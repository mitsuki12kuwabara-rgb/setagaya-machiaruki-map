/* =====================================================================
   まちあるきマップ 初期データ（シード）
   ---------------------------------------------------------------------
   ・チーム共有モード（合言葉）では、このファイルは「最初の種（たね）」です。
     サーバー（スプレッドシート）にデータが無いときだけ、この内容が使われます。
     以後の追加・編集はサーバー側（スプレッドシート）が正になります。
   ・この端末だけモードでは、このファイル ＋ 端末の保存内容で表示します。

   ★ 下の「サンプル…」は見本です。実際のお店に置きかえてください。
     （合言葉モードなら、地図の編集 or スプレッドシートから編集できます）
   ===================================================================== */
window.__DATA = {
  meta: {
    title: "サンタさんからのおねがい まちあるきマップ",
    subtitle: "世田谷区 まちあるきイベント（2026年12月20日）",
    center: [35.6466, 139.6527],   // 世田谷区役所あたり
    zoom: 16
  },

  /* 協力・訪問先（モード①）。
     status: "visit"(当日訪問OK) / "flyer"(ビラ掲示・設置OK) / "nego"(交渉中) / "candidate"(候補・未打診)
     flyer:true=ビラに協力  visit:true=当日訪問に協力  （色は status で決まります） */
  places: [
    { id:"p-kuyakusho", name:"世田谷区役所（集合・解散）", kind:"landmark",
      lat:35.6466, lng:139.6527, addr:"世田谷区世田谷4-21-27 本庁舎1階 区民交流スペース",
      status:"visit", flyer:false, visit:true, note:"13:30 集合 / 16:30 解散。クリスマス会もここ。" },

    { id:"p-sample-pan1", name:"サンプル：パン屋さん①", kind:"bakery",
      lat:35.6479, lng:139.6512, addr:"（住所をここに）",
      status:"visit", flyer:true, visit:true, note:"当日訪問OK・ビラ掲示OKの見本。" },
    { id:"p-sample-cafe1", name:"サンプル：カフェ①", kind:"cafe",
      lat:35.6452, lng:139.6549, addr:"（住所をここに）",
      status:"flyer", flyer:true, visit:false, note:"ビラ掲示だけ協力してくれた見本。" },
    { id:"p-sample-pan2", name:"サンプル：パン屋さん②", kind:"bakery",
      lat:35.6441, lng:139.6508, addr:"（住所をここに）",
      status:"nego", flyer:false, visit:false, note:"交渉中の見本。" },
    { id:"p-sample-cafe2", name:"サンプル：カフェ②", kind:"cafe",
      lat:35.6488, lng:139.6555, addr:"（住所をここに）",
      status:"candidate", flyer:false, visit:false, note:"候補・まだ打診していない見本。" }
  ],

  /* グループ別ルート（モード②）。
     stops = 訪問する place の id を「回る順」に並べる。スプレッドシートで並べ替え可。 */
  groups: [
    { id:"g-a", name:"Aグループ", color:"#e8384f",
      stops:["p-kuyakusho","p-sample-pan1","p-sample-cafe1","p-kuyakusho"] },
    { id:"g-b", name:"Bグループ", color:"#2b8cbe",
      stops:["p-kuyakusho","p-sample-pan2","p-sample-cafe2","p-kuyakusho"] }
  ],

  /* 子どもの発見（モード③）。当日に学生ファシリテーターが代理で追加していく。
     type: "like"(すき♥) / "danger"(あぶない⚠) / "wakuwaku"(ワクワク⭐) */
  discoveries: [
    // 例: { id:"d-xxx", type:"like", lat:35.647, lng:139.651, comment:"おはなが きれい", groupId:"g-a", by:"見本", ts:0 }
  ]
};
