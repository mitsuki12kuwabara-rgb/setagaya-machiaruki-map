/* =====================================================================
   まちあるきマップ 設定ファイル
   ---------------------------------------------------------------------
   ここだけ編集すれば、チーム共有（合言葉方式）の ON / OFF ができます。

   ・SHEET_URL を空（""）のまま → 「この端末だけ」モードで動きます。
     　→ 追加・編集した内容はこの端末にだけ保存されます（共有なし）。
   ・SHEET_URL に Apps Script の /exec URL を入れる → チーム共有モード。
     　→ 合言葉を知っている人が、複数の端末からリアルタイムで共有・編集できます。
        設定手順は tools/google-sheets-setup.md を見てください。
   ===================================================================== */
window.__CONFIG = {
  // Apps Script ウェブアプリの URL（末尾が /exec）。未設定なら "" のまま。
  SHEET_URL: "https://script.google.com/macros/s/AKfycbyGYskstbHlJCE-cfNj9nUoO4M8KxNMRF9LahCf_rIRGK2l90ZDZUkXp7ZsrN6DN-uL/exec",

  // このページが必要とするバックエンドの版。バックエンド(.gs)が古いと警告します。
  REQUIRED_BACKEND: 1,

  // 既定の地図の見た目（"sukkiri" すっきり / "meyasu" 目安 / "kihon" 基本）
  DEFAULT_BASEMAP: "meyasu",

  // サーバーと同期する間隔（ミリ秒）。30秒。
  SYNC_INTERVAL_MS: 30000
};
