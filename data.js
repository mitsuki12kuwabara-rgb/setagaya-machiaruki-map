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
  ],

  /* 広報板（掲示板）（モード④：ビラ掲示の進捗管理）。
     area: "kami"(上町地区) / "waka"(若林地区)。no=区の管理番号。
     座標は住所から地理院ジオコーディングで自動設定（地図の「位置を調整」で微修正可）。
     状態・写真・メモは合言葉モードで編集し、スプレッドシートに同期されます。
     出典: 世田谷区 上町/若林まちづくりセンター「広報板配置図」。 */
  boards: [
    /* ── 上町地区 広報板（計27基） ── */
    { id:"b-4-1", area:"kami", no:"4-1", lat:35.644688, lng:139.643188, addr:"桜1-27-28", place:"桜木ふれあい緑地" },
    { id:"b-4-2", area:"kami", no:"4-2", lat:35.646099, lng:139.641678, addr:"桜1-48-15", place:"桜木中学校西側" },
    { id:"b-4-3", area:"kami", no:"4-3", lat:35.642826, lng:139.636581, addr:"桜2-3-8", place:"桜みんなの公園北側" },
    { id:"b-4-6", area:"kami", no:"4-6", lat:35.639248, lng:139.634872, addr:"桜3-14-13", place:"" },
    { id:"b-4-8", area:"kami", no:"4-8", lat:35.641258, lng:139.650864, addr:"世田谷1-15-3", place:"世田谷中央病院 向かい" },
    { id:"b-4-9", area:"kami", no:"4-9", lat:35.641781, lng:139.647461, addr:"世田谷1-23-5", place:"上町まちづくりセンター前" },
    { id:"b-4-10", area:"kami", no:"4-10", lat:35.640366, lng:139.647705, addr:"世田谷1-37", place:"" },
    { id:"b-4-11", area:"kami", no:"4-11", lat:35.640633, lng:139.645126, addr:"世田谷1-41-22", place:"" },
    { id:"b-4-12", area:"kami", no:"4-12", lat:35.642925, lng:139.641022, addr:"世田谷2-29", place:"東京都第二建設事務所前" },
    { id:"b-4-15", area:"kami", no:"4-15", lat:35.640762, lng:139.640381, addr:"世田谷2-25-10", place:"世田谷地区会館前" },
    { id:"b-4-16", area:"kami", no:"4-16", lat:35.643932, lng:139.648148, addr:"世田谷3-11-3", place:"" },
    { id:"b-4-19", area:"kami", no:"4-19", lat:35.647545, lng:139.651581, addr:"世田谷4-25-1", place:"" },
    { id:"b-4-20", area:"kami", no:"4-20", lat:35.639397, lng:139.652771, addr:"弦巻1-9", place:"弦巻小学校裏門左側塀" },
    { id:"b-4-21", area:"kami", no:"4-21", lat:35.639069, lng:139.650482, addr:"弦巻1-34-17", place:"常在寺西側" },
    { id:"b-4-22", area:"kami", no:"4-22", lat:35.638653, lng:139.646881, addr:"弦巻3-25-16", place:"グランコート西側" },
    { id:"b-4-23", area:"kami", no:"4-23", lat:35.634647, lng:139.651703, addr:"弦巻2-18-21", place:"" },
    { id:"b-4-24", area:"kami", no:"4-24", lat:35.636219, lng:139.653427, addr:"弦巻2-23-1", place:"事務センター裏" },
    { id:"b-4-25", area:"kami", no:"4-25", lat:35.635197, lng:139.645401, addr:"弦巻3-10-14", place:"三丁目公園角" },
    { id:"b-4-26", area:"kami", no:"4-26", lat:35.636913, lng:139.649384, addr:"弦巻1-42", place:"" },
    { id:"b-4-27", area:"kami", no:"4-27", lat:35.638599, lng:139.644272, addr:"弦巻3-23", place:"松丘小学校東側" },
    { id:"b-4-28", area:"kami", no:"4-28", lat:35.634644, lng:139.641769, addr:"弦巻4-9-15", place:"サンピエス桜新町" },
    { id:"b-4-31", area:"kami", no:"4-31", lat:35.636822, lng:139.640503, addr:"弦巻5-10-1", place:"公社 大山道" },
    { id:"b-4-32", area:"kami", no:"4-32", lat:35.638546, lng:139.641006, addr:"弦巻5-13-19", place:"デイホーム弦巻北側" },
    { id:"b-4-33", area:"kami", no:"4-33", lat:35.637863, lng:139.63649, addr:"弦巻5-26", place:"" },
    { id:"b-4-34", area:"kami", no:"4-34", lat:35.644276, lng:139.651031, addr:"世田谷4-15-3", place:"デイホーム世田谷前" },
    { id:"b-4-35", area:"kami", no:"4-35", lat:35.638824, lng:139.636948, addr:"桜3-9-5", place:"桜三丁目公園" },
    { id:"b-4-36", area:"kami", no:"4-36", lat:35.641068, lng:139.64267, addr:"世田谷2-22-8", place:"世田谷二丁目ふれあい公園" },
    /* ── 若林地区 広報板（計16基） ── */
    { id:"b-3-01", area:"waka", no:"3-01", lat:35.641357, lng:139.666565, addr:"三軒茶屋2-5-10", place:"緑道脇" },
    { id:"b-3-05", area:"waka", no:"3-05", lat:35.643204, lng:139.664398, addr:"三軒茶屋2-20-17", place:"三軒茶屋シティハウス前" },
    { id:"b-3-06", area:"waka", no:"3-06", lat:35.642502, lng:139.665741, addr:"三軒茶屋2-23", place:"ハウス三軒茶屋横" },
    { id:"b-3-07", area:"waka", no:"3-07", lat:35.642284, lng:139.663956, addr:"三軒茶屋2-27-8", place:"三軒茶屋公園前" },
    { id:"b-3-08", area:"waka", no:"3-08", lat:35.641239, lng:139.663712, addr:"三軒茶屋2-29-9", place:"緑道脇" },
    { id:"b-3-09", area:"waka", no:"3-09", lat:35.642029, lng:139.661865, addr:"三軒茶屋2-49-16", place:"世田谷ロイヤルテラス前" },
    { id:"b-3-11", area:"waka", no:"3-11", lat:35.643299, lng:139.66098, addr:"若林1-18-10", place:"みかみビル横" },
    { id:"b-3-12", area:"waka", no:"3-12", lat:35.646385, lng:139.664383, addr:"若林2-4-5", place:"緑道脇" },
    { id:"b-3-16", area:"waka", no:"3-16", lat:35.643692, lng:139.655838, addr:"若林3-19-1", place:"" },
    { id:"b-3-17", area:"waka", no:"3-17", lat:35.6478, lng:139.661804, addr:"若林2-18-1", place:"稲荷神社前" },
    { id:"b-3-19", area:"waka", no:"3-19", lat:35.64492, lng:139.660492, addr:"若林3-34-1", place:"(旧)若林まちづくりセンター前" },
    { id:"b-3-20", area:"waka", no:"3-20", lat:35.646107, lng:139.660263, addr:"若林4-1-2", place:"世田谷線脇" },
    { id:"b-3-22", area:"waka", no:"3-22", lat:35.646519, lng:139.654846, addr:"若林4-34-2", place:"若林公園前" },
    { id:"b-3-23", area:"waka", no:"3-23", lat:35.648018, lng:139.656647, addr:"若林4-37-8", place:"ひだまり友遊会館前" },
    { id:"b-3-24", area:"waka", no:"3-24", lat:35.646042, lng:139.663589, addr:"若林1-34-2", place:"若林複合施設前" },
    { id:"b-3-26", area:"waka", no:"3-26", lat:35.649174, lng:139.657944, addr:"若林5-27-28", place:"若林小学校脇" }
  ]
};
