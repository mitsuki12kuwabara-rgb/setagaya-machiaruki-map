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

    /* ── 当日訪問OK（インタビュー可） status:"visit" 緑 ── */
    { id:"p-kyoooban", name:"京おおばん", kind:"other",
      lat:35.6438663, lng:139.6538382, addr:"世田谷区世田谷4-13-18",
      status:"visit", flyer:false, visit:true, note:"和菓子（大判焼き）。当日訪問OK・インタビュー可。" },
    { id:"p-fanpan", name:"ふぁんぱん", kind:"bakery",
      lat:35.6460945, lng:139.6557774, addr:"世田谷区若林4-27-9 エスペラント小杉",
      status:"visit", flyer:false, visit:true, note:"ベーカリー。当日訪問OK・インタビュー可。" },
    { id:"p-oculus", name:"OCULUS", kind:"cafe",
      lat:35.6465041, lng:139.6573634, addr:"世田谷区若林",
      status:"visit", flyer:false, visit:true, note:"カフェ・喫茶。当日訪問OK・インタビュー可。" },
    { id:"p-greentable", name:"Green Table Club", kind:"cafe",
      lat:35.6491498, lng:139.6558309, addr:"世田谷区若林",
      status:"visit", flyer:false, visit:true, note:"八百屋が営む野菜のカフェ。当日訪問OK・インタビュー可。" },
    { id:"p-alldaycafe", name:"ALL DAY CAFE", kind:"cafe",
      lat:35.6475541, lng:139.6576546, addr:"世田谷区若林",
      status:"visit", flyer:false, visit:true, note:"カフェ・喫茶（フリーWi-Fi）。当日訪問OK・インタビュー可。" },

    /* ── ビラの貼付・配置に協力 status:"flyer" 青 ── */
    { id:"p-byby", name:"BY & BY coffee and bar", kind:"cafe",
      lat:35.6451494, lng:139.6557297, addr:"世田谷区若林4-26-9",
      status:"flyer", flyer:true, visit:false, note:"コーヒーショップ・バー。ビラ掲示・設置に協力。" },
    { id:"p-mountainhut", name:"COFFEE&CAKES MountainHut", kind:"cafe",
      lat:35.6435726, lng:139.6505136, addr:"世田谷区世田谷（世田谷駅東口）",
      status:"flyer", flyer:true, visit:false, note:"コーヒーショップ・喫茶店。ビラ掲示・設置に協力。" },
    { id:"p-crepe8", name:"クレープショップハチ 若林公園前店", kind:"other",
      lat:35.6463429, lng:139.6551039, addr:"世田谷区若林",
      status:"flyer", flyer:true, visit:false, note:"クレープ店。ビラ掲示・設置に協力。" },
    { id:"p-ticca", name:"TICCA TOKYO（ティッカ東京）", kind:"other",
      lat:35.6465529, lng:139.6542764, addr:"世田谷区世田谷",
      status:"flyer", flyer:true, visit:false, note:"衣料品店。ビラ掲示・設置に協力。" },
    { id:"p-pony", name:"ポニークリーニング 松陰神社前店", kind:"other",
      lat:35.6448853, lng:139.6556467, addr:"世田谷区世田谷4丁目",
      status:"flyer", flyer:true, visit:false, note:"クリーニング店。ビラ掲示・設置に協力。" },
    { id:"p-nanohana", name:"なのはな薬局 世田谷店", kind:"other",
      lat:35.6425179, lng:139.6509924, addr:"世田谷区世田谷（世田谷駅近く）",
      status:"flyer", flyer:true, visit:false, note:"調剤薬局。ビラ掲示・設置に協力。" },
    { id:"p-childeyes", name:"チャイルド・アイズ 世田谷校", kind:"other",
      lat:35.6423121, lng:139.652423, addr:"世田谷区世田谷1-13-12 シャンアインイイダ1階",
      status:"flyer", flyer:true, visit:false, note:"幼児教育・受験予備校。ビラ掲示・設置に協力。" },
    { id:"p-wakabayashi-jidokan", name:"世田谷区立若林児童館", kind:"other",
      lat:35.64863, lng:139.656977, addr:"世田谷区若林5丁目",
      status:"flyer", flyer:true, visit:false, note:"児童館。ビラ掲示・設置に協力。" },
    { id:"p-enkoin-yochien", name:"円光院幼稚園", kind:"other",
      lat:35.650337, lng:139.652144, addr:"世田谷区世田谷",
      status:"flyer", flyer:true, visit:false, note:"幼稚園。ビラ掲示・設置に協力。" },
    { id:"p-yamazaki-sho", name:"世田谷区立山崎小学校", kind:"other",
      lat:35.6511296, lng:139.655292, addr:"世田谷区弦巻",
      status:"flyer", flyer:true, visit:false, note:"小学校。ビラ掲示・設置に協力。" },
    { id:"p-shiroyama-sho", name:"世田谷区立城山小学校", kind:"other",
      lat:35.6487024, lng:139.6507808, addr:"世田谷区世田谷",
      status:"flyer", flyer:true, visit:false, note:"小学校。ビラ掲示・設置に協力。" }
  ],

  /* グループ別ルート（モード②）。
     stops = 訪問する place の id を「回る順」に並べる。スプレッドシートで並べ替え可。 */
  groups: [
    { id:"g-a", name:"Aグループ", color:"#e8384f",
      stops:["p-kuyakusho","p-fanpan","p-oculus","p-kyoooban","p-kuyakusho"] },
    { id:"g-b", name:"Bグループ", color:"#2b8cbe",
      stops:["p-kuyakusho","p-alldaycafe","p-greentable","p-kuyakusho"] }
  ],

  /* 子どもの発見（モード③）。当日に学生ファシリテーターが代理で追加していく。
     type: "like"(すき♥) / "danger"(あぶない⚠) / "wakuwaku"(ワクワク⭐) */
  discoveries: [
    // 例: { id:"d-xxx", type:"like", lat:35.647, lng:139.651, comment:"おはなが きれい", groupId:"g-a", by:"見本", ts:0 }
  ]
};
