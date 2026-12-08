/* =====================================================================
   まちあるきマップ チーム共有バックエンド（Google Apps Script）
   ---------------------------------------------------------------------
   役割：地図の「協力店 / ルート / 子どもの発見」を、合言葉を知っている人だけが
         複数の端末からリアルタイムに共有・編集できるようにする。
   方式：多摩市高齢者マップと同じ「合言葉(TEAM_KEY)方式」。
         認証は合言葉。URL が知られても、合言葉が合わない人は読み書きできない。
   セットアップ手順：tools/google-sheets-setup.md を参照。
   ===================================================================== */

var BACKEND_VERSION = 1;              // config.js の REQUIRED_BACKEND と対応
var SHEET_RECORDS = "records";        // データ本体（1行=1レコード）
var SHEET_HISTORY = "history";        // だれが・いつ・なにを したかの記録

/* ---- メニュー（スプレッドシートを開くと上部に出ます） ---- */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("まちあるきマップ")
    .addItem("① 最初のシートを作る", "setupSheets")
    .addItem("② 合言葉を決める／変える", "setTeamKey")
    .addItem("③ 写真機能をオンにする（ドライブ承認）", "authorizeDrive")
    .addItem("（確認）いまの合言葉を表示", "showTeamKey")
    .addToUi();
}

/* ③ 掲示板の写真機能をオンにする（＝ドライブへのアクセスを承認する）
   この項目を実行すると、はじめてドライブを使うため承認画面が出ます。
   画面の案内どおりに許可すると、以後 Web アプリから写真を保存できるようになります。 */
function authorizeDrive() {
  var ui = SpreadsheetApp.getUi();
  try {
    var f = photoFolder();                                   // ← ここで初めて Drive を使う＝承認が求められる
    var test = f.createFile(Utilities.newBlob("ok", "text/plain", "setup-check.txt"));
    test.setTrashed(true);                                   // 動作確認用ファイルはすぐ削除
    ui.alert("写真機能をオンにしました。\n\n保存先フォルダ：「" + f.getName() + "」\n\nこれで掲示板の写真をアップロードできます。マップで試してみてください。");
  } catch (e) {
    ui.alert("まだ承認が完了していないようです。\nもう一度この項目を実行し、画面の指示に沿って『ドライブへのアクセス』を許可してください。\n\n（詳細：" + e + "）");
  }
}

function setupSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss.getSheetByName(SHEET_RECORDS)) {
    var s = ss.insertSheet(SHEET_RECORDS);
    s.appendRow(["id", "kind", "json", "ts", "operator", "deleted"]);
    s.setFrozenRows(1);
  }
  if (!ss.getSheetByName(SHEET_HISTORY)) {
    var h = ss.insertSheet(SHEET_HISTORY);
    h.appendRow(["日時", "操作者", "action", "件数", "詳細"]);
    h.setFrozenRows(1);
  }
  SpreadsheetApp.getUi().alert("シートを用意しました。次に『② 合言葉を決める』を押してください。");
}

function setTeamKey() {
  var ui = SpreadsheetApp.getUi();
  var r = ui.prompt("合言葉を決める", "チームで使う合言葉（パスワード）を入力してください。", ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var key = (r.getResponseText() || "").trim();
  if (!key) { ui.alert("空の合言葉は設定できません。"); return; }
  PropertiesService.getScriptProperties().setProperty("TEAM_KEY", key);
  ui.alert("合言葉を設定しました。この合言葉を、地図を使う人にだけ伝えてください。");
}

function showTeamKey() {
  var key = PropertiesService.getScriptProperties().getProperty("TEAM_KEY");
  SpreadsheetApp.getUi().alert(key ? ("いまの合言葉：" + key) : "まだ合言葉が未設定です。");
}

/* ---- 通信入口 ---- */
function doGet(e) {
  // 動作確認用。データは返さない。
  return json({ ok: true, backend: BACKEND_VERSION, hint: "POST で action=ping/pull/push を送ってください。" });
}

function doPost(e) {
  var body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json({ ok: false, error: "badjson" }); }

  var action = body.action || "";

  // ping 以外も含め、まず合言葉を確認
  var saved = PropertiesService.getScriptProperties().getProperty("TEAM_KEY");
  if (!saved) return json({ ok: false, error: "nokey", backend: BACKEND_VERSION });
  if ((body.key || "") !== saved) {
    Utilities.sleep(1200);                      // 総当たり対策（わざと遅らせる）
    return json({ ok: false, error: "key" });
  }

  if (action === "ping") return json({ ok: true, backend: BACKEND_VERSION });
  if (action === "pull") return doPull();
  if (action === "push") return doPush(body);
  if (action === "photo") return doPhoto(body);
  return json({ ok: false, error: "action" });
}

/* ---- 掲示板の写真を Google ドライブに保存して、表示できるURLを返す ----
   dataUrl: "data:image/jpeg;base64,...."（スマホで撮った写真を縮小したもの）
   保存先：マイドライブ内の「まちあるきマップ_掲示板写真」フォルダ（自動作成）
   共有：リンクを知っている全員が閲覧可（地図の<img>に表示するため）           */
function doPhoto(body) {
  try {
    var dataUrl = body.dataUrl || "";
    var m = dataUrl.match(/^data:([^;]+);base64,(.*)$/);
    if (!m) return json({ ok: false, error: "baddata" });
    var contentType = m[1];
    var bytes = Utilities.base64Decode(m[2]);
    var name = (body.filename || ("board-" + (body.id || "x") + ".jpg")).toString().slice(0, 80);
    var blob = Utilities.newBlob(bytes, contentType, name);

    var folder = photoFolder();
    // 同じ掲示板の古い写真があれば消す（id が名前に含まれる前提）
    if (body.id) {
      var old = folder.getFilesByName(name);
      while (old.hasNext()) { try { old.next().setTrashed(true); } catch (e) {} }
    }
    var file = folder.createFile(blob);
    try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
    var id = file.getId();
    sheet(SHEET_HISTORY).appendRow([new Date(), (body.operator || "匿名"), "photo", 1, "board:" + (body.id || "")]);
    // lh3 形式は <img src> で確実に表示できる
    return json({ ok: true, backend: BACKEND_VERSION, url: "https://lh3.googleusercontent.com/d/" + id, fileId: id });
  } catch (err) {
    return json({ ok: false, error: "photofail", detail: String(err) });
  }
}
function photoFolder() {
  var props = PropertiesService.getScriptProperties();
  var fid = props.getProperty("PHOTO_FOLDER_ID");
  if (fid) { try { return DriveApp.getFolderById(fid); } catch (e) {} }
  var name = "まちあるきマップ_掲示板写真";
  var it = DriveApp.getFoldersByName(name);
  var folder = it.hasNext() ? it.next() : DriveApp.createFolder(name);
  props.setProperty("PHOTO_FOLDER_ID", folder.getId());
  return folder;
}

function doPull() {
  var sh = sheet(SHEET_RECORDS);
  var values = sh.getDataRange().getValues();
  var out = [];
  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    if (!row[0]) continue;
    var data = {};
    try { data = JSON.parse(row[2] || "{}"); } catch (err) { data = {}; }
    out.push({ id: row[0], kind: row[1], data: data, ts: Number(row[3]) || 0,
               operator: row[4] || "", deleted: row[5] === true || row[5] === "TRUE" || row[5] === 1 });
  }
  return json({ ok: true, backend: BACKEND_VERSION, records: out });
}

function doPush(body) {
  var recs = body.records || [];
  var operator = (body.operator || "匿名").toString().slice(0, 40);
  var sh = sheet(SHEET_RECORDS);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var values = sh.getDataRange().getValues();
    var index = {};                                  // id -> 行番号(1始まり)
    for (var i = 1; i < values.length; i++) { if (values[i][0]) index[values[i][0]] = i + 1; }

    var changed = 0;
    for (var j = 0; j < recs.length; j++) {
      var r = recs[j];
      if (!r || !r.id) continue;
      var ts = Number(r.ts) || Date.now();
      var rowData = [r.id, r.kind || "", JSON.stringify(r.data || {}), ts, operator, !!r.deleted];
      var at = index[r.id];
      if (at) {
        var oldTs = Number(values[at - 1][3]) || 0;
        if (ts >= oldTs) { sh.getRange(at, 1, 1, 6).setValues([rowData]); changed++; }  // 後勝ち
      } else {
        sh.appendRow(rowData); changed++;
      }
    }
    if (changed > 0) {
      sheet(SHEET_HISTORY).appendRow([new Date(), operator, "push", changed, summarize(recs)]);
    }
    return json({ ok: true, backend: BACKEND_VERSION, changed: changed });
  } finally {
    lock.releaseLock();
  }
}

/* ---- 小さな道具 ---- */
function sheet(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) { setupSheets(); sh = ss.getSheetByName(name); }
  return sh;
}
function summarize(recs) {
  var m = {};
  for (var i = 0; i < recs.length; i++) { var k = (recs[i].kind || "?") + (recs[i].deleted ? "(削除)" : ""); m[k] = (m[k] || 0) + 1; }
  return Object.keys(m).map(function (k) { return k + ":" + m[k]; }).join(" / ");
}
function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
