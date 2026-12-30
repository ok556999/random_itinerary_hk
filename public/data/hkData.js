export const HK_DISTRICTS = [
  {
    region: '香港島',
    regionKey: 'hk_island',
    districts: ['中西區', '灣仔區', '東區', '南區'],
  },
  {
    region: '九龍',
    regionKey: 'kowloon',
    districts: ['油尖旺區', '深水埗區', '九龍城區', '黃大仙區', '觀塘區'],
  },
  {
    region: '新界',
    regionKey: 'new_territories',
    districts: [
      '葵青區',
      '荃灣區',
      '屯門區',
      '元朗區',
      '北區',
      '大埔區',
      '沙田區',
      '西貢區',
      '離島區',
    ],
  },
];

export const ALL_DISTRICTS = HK_DISTRICTS.flatMap((g) => g.districts);

export const STYLE_OPTIONS = [
  { id: 'chill', label: 'Chill 慢活', desc: '海濱散步、歎啡、慢節奏' },
  { id: 'arts', label: '文青藝文', desc: '獨立書店、展覽、活化古蹟' },
  { id: 'food', label: '美食掃街', desc: '地道小食、人氣餐廳、甜品' },
  { id: 'crazy', label: 'Crazy 刺激', desc: '破格體驗、高能量探索、挑戰' },
  { id: 'photo', label: '打卡影相', desc: '建築美學、日落秘境、街拍' },
  { id: 'date', label: '拍拖約會', desc: '浪漫氛圍、精緻小店、夜景' },
];

export const RANDOMNESS_LEVELS = {
  1: { label: 'Lv.1 穩陣經典', desc: '全選口碑高、人氣地標與零伏餐廳' },
  2: { label: 'Lv.2 經典微調', desc: '70% 熱門推介 + 30% 特色小店' },
  3: { label: 'Lv.3 平衡探索', desc: '熱門與隱世各半，兼顧順路與新鮮感' },
  4: { label: 'Lv.4 隱世發掘', desc: '主打街坊秘境、冷門好去處與巷弄小店' },
  5: { label: 'Lv.5 極限冒險', desc: '大膽混搭、奇趣路線，跳出舒適圈' },
};

export const AI_MODELS = [
  { id: '@cf/openai/gpt-oss-120b', label: 'GPT-OSS 120B（預設・最強排程）' },
  { id: '@cf/qwen/qwen3.8-27b', label: 'Qwen 3.8 27B（地道港式中文）' },
  { id: '@cf/google/gemma-4-26b-a4b-it', label: 'Gemma 4 26B（極速慳額度）' },
];

// Curated Hong Kong places per district for local demo / offline fallback
const DISTRICT_PLACES = {
  中西區: [
    { name: '大館 Tai Kwun', category: '藝文', openTime: '08:00', closeTime: '23:00', address: '中環荷李活道 10 號', reason: '前中區警署建築群活化而成，紅磚建築極具歷史感，免費展覽與中庭空間非常適合慢行打卡。', vibes: ['arts', 'photo', 'chill'], tier: 1 },
    { name: 'PMQ 元創方', category: '藝文', openTime: '07:00', closeTime: '23:00', address: '中環鴨巴甸街 35 號', reason: '匯聚香港本地設計師小店、手作工作室與特色展覽，轉角總會發現驚喜設計品。', vibes: ['arts', 'photo', 'date'], tier: 2 },
    { name: '蘭芳園（中環老店）', category: '餐廳', openTime: '07:30', closeTime: '18:00', address: '中環結志街 2 號', reason: '絲襪奶茶始祖配招牌蔥油雞扒撈丁，保留最地道鐵皮大牌檔風味。', vibes: ['food', 'chill'], tier: 1 },
    { name: 'Halfway Coffee 半路咖啡', category: '咖啡店', openTime: '08:00', closeTime: '18:00', address: '上環摩羅上街 26 號', reason: '以懷舊萬壽無疆瓷杯沖泡精品咖啡，置身古董街氛圍感滿分。', vibes: ['chill', 'arts', 'photo'], tier: 3, surpriseHint: '藏身古董街轉角，用懷舊瓷杯歎一杯精品手沖' },
    { name: '西環泳棚', category: '打卡', openTime: '06:00', closeTime: '22:00', address: '堅尼地城域多利道', reason: '香港僅存的懷舊木橋泳棚，黃昏時分海面金光閃閃，是攝影發燒友必到秘境。', vibes: ['photo', 'date', 'crazy'], tier: 4, surpriseHint: '沿石級直落海邊，一條伸向日落大海嘅隱世木橋' },
    { name: '沾仔記（威靈頓街）', category: '餐廳', openTime: '11:00', closeTime: '21:30', address: '中環威靈頓街 98 號', reason: '米芝蓮推介乒乓球大細鮮蝦雲吞麵，上菜快又彈牙抵食。', vibes: ['food'], tier: 1 },
    { name: '文武廟', category: '景點', openTime: '08:00', closeTime: '18:00', address: '上環荷李活道 124 號', reason: '百年古廟內巨型塔香垂掛，光影從天井灑落，與周邊摩登中環形成強烈對比。', vibes: ['arts', 'photo'], tier: 2 },
    { name: '山頂盧吉道觀景台', category: '景點', openTime: '00:00', closeTime: '23:59', address: '香港山頂盧吉道', reason: '平緩易行的林蔭步道，可 270 度俯瞰維港兩岸無敵天際線。', vibes: ['chill', 'date', 'photo', 'crazy'], tier: 2 },
  ],
  灣仔區: [
    { name: '藍屋建築群', category: '藝文', openTime: '10:00', closeTime: '18:00', address: '灣仔石水渠街 72A 號', reason: '戰前唐樓建築群與香港故事館，保留老灣仔社區人情味與鮮明藍色外牆。', vibes: ['arts', 'photo'], tier: 2 },
    { name: '利東街 Lee Tung Avenue', category: '打卡', openTime: '10:00', closeTime: '22:00', address: '灣仔皇后大道東 200 號', reason: '歐陸式林蔭步行街，隨節日更換主題燈飾，夜晚散步氣氛極佳。', vibes: ['date', 'photo', 'chill'], tier: 1 },
    { name: '金鳳茶餐廳', category: '餐廳', openTime: '06:45', closeTime: '19:00', address: '灣仔春園街 41 號', reason: '招牌凍奶茶（無冰原味）配新鮮出爐雞批同菠蘿油，老字號必食之選。', vibes: ['food'], tier: 1 },
    { name: '星街小區 Starstreet Precinct', category: '咖啡店', openTime: '09:00', closeTime: '21:00', address: '灣仔星街及日街一帶', reason: '鬧中取靜的斜路小區，聚集獨立設計店、型格 Café 與歐陸小酒館。', vibes: ['chill', 'arts', 'date'], tier: 3, surpriseHint: '離繁華大道只係三分鐘斜路，隱藏歐陸慢活小社區' },
    { name: '灣仔海濱長廊（水上運動及康樂主題區）', category: '景點', openTime: '00:00', closeTime: '23:59', address: '灣仔鴻興道以北', reason: '超長海濱散步徑配維港日落景致，仲有退役東鐵「烏蠅頭」列車打卡位。', vibes: ['chill', 'photo', 'date', 'crazy'], tier: 2 },
    { name: '再興燒臘飯店', category: '餐廳', openTime: '09:30', closeTime: '21:30', address: '灣仔軒尼詩道 265 號', reason: '百年秘製叉燒配靈魂秘製醬汁，香港最具代表性的平民燒味飯。', vibes: ['food'], tier: 1 },
  ],
  東區: [
    { name: '油街實現 Oi!', category: '藝文', openTime: '10:00', closeTime: '20:00', address: '北角油街 12 號', reason: '二級歷史紅磚會所化身免費當代藝術空間，草地庭院配現代展覽極度治癒。', vibes: ['arts', 'chill', 'photo'], tier: 2 },
    { name: '春秧街露天街市', category: '景點', openTime: '08:00', closeTime: '19:30', address: '北角春秧街', reason: '電車直接穿過熱鬧街市人群的香港奇景，感受最生猛地道的生活脈搏。', vibes: ['photo', 'crazy', 'food'], tier: 3, surpriseHint: '叮叮車喺你身邊兩呎穿過熙攘街市嘅香港獨有奇景' },
    { name: '東岸公園主題區', category: '打卡', openTime: '00:00', closeTime: '23:59', address: '炮台山屈臣道以西', reason: '香港首條向公眾開放的防波堤，360 度近距離睇維港日落與夜景。', vibes: ['chill', 'date', 'photo'], tier: 1 },
    { name: '鰂魚涌海山樓（怪獸大廈）', category: '打卡', openTime: '08:00', closeTime: '21:00', address: '鰂魚涌英皇道 1028 號', reason: '高密度復古住宅建築群，抬頭仰望極具視覺震撼（請保持安靜尊重住客）。', vibes: ['photo', 'crazy'], tier: 2 },
    { name: '東寶小館／北角地道大牌檔', category: '餐廳', openTime: '17:30', closeTime: '23:30', address: '北角渣華道一帶', reason: '戰鬥碗飲啤酒配鑊氣小炒，氣氛熱鬧澎湃，適合 Crazy 風格夜晚狂歡。', vibes: ['food', 'crazy'], tier: 3 },
    { name: '太古坊 Artisan Café 漫步', category: '咖啡店', openTime: '08:30', closeTime: '19:00', address: '鰂魚涌糖廠街一帶', reason: '週末人流較少，在紅磚商業區巷弄歎杯手沖咖啡非常寫意。', vibes: ['chill', 'arts'], tier: 3 },
  ],
  南區: [
    { name: '赤柱市集與美利樓', category: '景點', openTime: '10:00', closeTime: '19:00', address: '赤柱大街', reason: '充滿異國度假風情的海濱小鎮，逛特色攤檔再於海邊吹風超放鬆。', vibes: ['chill', 'date', 'photo'], tier: 1 },
    { name: '淺水灣海灘與 The Pulse', category: '打卡', openTime: '08:00', closeTime: '22:00', address: '淺水灣海灘道 28 號', reason: '水清沙幼的彎月形沙灘，傍晚在海邊餐廳睇日落充滿度假感。', vibes: ['chill', 'date', 'photo'], tier: 1 },
    { name: '香港仔避風塘舢舨遊', category: '活動', openTime: '09:30', closeTime: '18:00', address: '香港仔海濱公園碼頭', reason: '搭傳統街渡穿梭漁船與避風塘之間，近距離認識香港漁港歷史。', vibes: ['arts', 'crazy', 'photo'], tier: 4, surpriseHint: '坐上傳統木舢舨，喺百年漁港水面穿梭探索' },
    { name: '黃竹坑南港島藝術區畫廊', category: '藝文', openTime: '11:00', closeTime: '19:00', address: '黃竹坑業發街一帶工廈', reason: '多間國際級當代藝術畫廊與型格咖啡烘焙室藏身工廈之中，文青必探。', vibes: ['arts', 'chill'], tier: 4, surpriseHint: '搭貨𨋢上工廈，推開門係純白美術館同隱世烘豆室' },
    { name: '鴨脷洲大街地道海鮮小店', category: '餐廳', openTime: '11:00', closeTime: '22:00', address: '鴨脷洲大街', reason: '新鮮街市海鮮即買即煮，或者試試地道艇仔粉，鮮味十足。', vibes: ['food'], tier: 2 },
  ],
  油尖旺區: [
    { name: 'M+ 視覺文化博物館', category: '藝文', openTime: '10:00', closeTime: '18:00', address: '西九文化區博物館道 38 號', reason: '亞洲首間全球性當代視覺文化博物館，建築空間感極強，展品豐富。', vibes: ['arts', 'photo', 'date'], tier: 1 },
    { name: '西九文化區海濱草坪', category: '打卡', openTime: '06:00', closeTime: '23:00', address: '西九龍博物館道', reason: '坐喺草地望住維港日落野餐、聽街頭音樂，係香港最 Chill 嘅黃昏體驗。', vibes: ['chill', 'date', 'photo'], tier: 1 },
    { name: '廟街夜市與興記煲仔飯', category: '餐廳', openTime: '17:30', closeTime: '23:30', address: '油麻地廟街 15 號', reason: '炭火香脆飯焦煲仔飯配煎蠔餅，感受最經典港產片夜市氛圍。', vibes: ['food', 'crazy', 'photo'], tier: 2 },
    { name: '百老匯電影中心與 Kubrick 書店', category: '藝文', openTime: '11:30', closeTime: '22:00', address: '油麻地眾坊街 3 號', reason: '獨立電影迷聖地，睇完冷門好戲喺隔籬書店飲杯啡睇書，文青指數爆燈。', vibes: ['arts', 'chill', 'date'], tier: 3, surpriseHint: '油麻地一隅嘅電影與書香烏托邦，靜靜感受港產片情懷' },
    { name: '旺角金魚街與雀仔街探索', category: '景點', openTime: '10:30', closeTime: '21:00', address: '旺角通菜街北段', reason: '一袋袋懸掛於店外的五彩金魚形成超現實視覺畫面，街拍一流。', vibes: ['photo', 'crazy'], tier: 2 },
    { name: '澳洲牛奶公司／佐敦地道冰室', category: '餐廳', openTime: '07:30', closeTime: '22:00', address: '佐敦白加士街 47 號', reason: '極速上菜體驗配超滑炒蛋多士與蛋白燉鮮奶，充滿港式節奏感。', vibes: ['food', 'crazy'], tier: 1 },
  ],
  深水埗區: [
    { name: '大南街文青咖啡與選物小店群', category: '咖啡店', openTime: '10:00', closeTime: '19:00', address: '深水埗大南街一帶', reason: '香港最著名嘅文青聚腳點，皮革店、黑膠唱片舖與型格咖啡室林立。', vibes: ['arts', 'chill', 'photo'], tier: 1 },
    { name: '合益泰小食', category: '餐廳', openTime: '06:30', closeTime: '20:00', address: '深水埗桂林街 121 號', reason: '米芝蓮街頭小食推介，滑溜腸粉淋上香濃麻醬與甜醬，掃街必食。', vibes: ['food'], tier: 1 },
    { name: '美荷樓生活館', category: '藝文', openTime: '10:00', closeTime: '18:00', address: '深水埗巴域街 70 號', reason: '香港碩果僅存的 H 型第一代公屋，重現 50 至 70 年代基層生活面貌。', vibes: ['arts', 'photo'], tier: 2 },
    { name: '嘉頓山日落觀景台', category: '打卡', openTime: '06:00', closeTime: '22:00', address: '美荷樓後方山徑', reason: '只需行 15 分鐘石級就能俯瞰整個深水埗密麻萬家燈火，CP 值極高。', vibes: ['photo', 'date', 'crazy'], tier: 3, surpriseHint: '行 15 分鐘樓梯上到半山，成個九龍嘅萬家燈火就喺腳下' },
    { name: '鴨寮街尋寶跳蚤市場', category: '活動', openTime: '11:00', closeTime: '20:30', address: '深水埗鴨寮街', reason: '由菲林相機、古董收音機到奇趣電子零件應有盡有，啱晒尋寶冒險。', vibes: ['crazy', 'arts', 'photo'], tier: 3 },
    { name: '公和荳品廠', category: '餐廳', openTime: '07:00', closeTime: '21:00', address: '深水埗北河街 118 號', reason: '百年石磨豆腐花配香脆煎釀豆腐，豆香濃郁，行完街最佳輕食。', vibes: ['food', 'chill'], tier: 1 },
  ],
  九龍城區: [
    { name: '九龍寨城公園', category: '景點', openTime: '06:30', closeTime: '23:00', address: '九龍城東正道', reason: '江南園林風格古蹟公園，保留南門遺址與歷史展覽，清幽雅致。', vibes: ['arts', 'chill', 'photo'], tier: 1 },
    { name: '小泰國正宗泰菜館（城南道）', category: '餐廳', openTime: '11:30', closeTime: '22:30', address: '九龍城城南道一帶', reason: '有「小泰國」之稱，必試炭燒豬頸肉、生蝦刺身與足料冬蔭功。', vibes: ['food', 'crazy'], tier: 1 },
    { name: '牛棚藝術村', category: '藝文', openTime: '10:00', closeTime: '22:00', address: '土瓜灣馬頭角道 63 號', reason: '1908 年紅磚檢疫牛房改建的藝術聚落，遊人稀少，極具復古電影感。', vibes: ['arts', 'photo', 'chill'], tier: 3, surpriseHint: '百年紅磚古建築內藏本地藝術家工作室，靜謐又好影' },
    { name: '地茂館甜品', category: '餐廳', openTime: '12:00', closeTime: '23:30', address: '九龍城福佬村道 47 號', reason: '九龍城宵夜名店，生磨合桃露、芒果小丸子香滑濃郁。', vibes: ['food', 'date'], tier: 2 },
    { name: '啟德空中花園與海濱長廊', category: '打卡', openTime: '07:00', closeTime: '23:00', address: '啟德承豐道 33 號', reason: '以航空機身為概念的 1.4 公里空中花園，黃昏微風吹過非常開揚。', vibes: ['chill', 'date', 'photo'], tier: 2 },
  ],
  黃大仙區: [
    { name: '南蓮園池與志蓮淨苑', category: '景點', openTime: '07:00', closeTime: '21:00', address: '鑽石山鳳德道 60 號', reason: '鬧市中的唐代古典木構建築與日式庭園，金閣倒映池面，瞬間洗滌心靈。', vibes: ['chill', 'arts', 'photo'], tier: 1 },
    { name: '龍門樓素菜館（水簾瀑布旁）', category: '餐廳', openTime: '12:00', closeTime: '21:00', address: '鑽石山南蓮園池內', reason: '坐喺水簾瀑布後面享用精緻素菜，景觀獨特如置身世外桃源。', vibes: ['food', 'chill', 'date'], tier: 3, surpriseHint: '竟然要穿過一道水簾瀑布先入到去嘅隱世庭園餐廳' },
    { name: '嗇色園黃大仙祠', category: '景點', openTime: '07:30', closeTime: '16:30', address: '黃大仙竹園村 2 號', reason: '香港香火最鼎盛廟宇之一，求支籤睇下今日運勢，充滿傳統文化體驗。', vibes: ['arts', 'crazy'], tier: 1 },
    { name: '新蒲崗工廈隱世 Café 與文創空間', category: '咖啡店', openTime: '11:00', closeTime: '19:30', address: '新蒲崗五芳街一帶', reason: '傳統工業區近年湧現不少高質隱世咖啡店與手作工作坊，價錢親民有驚喜。', vibes: ['arts', 'chill', 'food'], tier: 4, surpriseHint: '工業大廈冷門巷弄入面，藏住一間連街坊都讚嘅高質小店' },
    { name: '獅子山郊野公園初段觀景行', category: '活動', openTime: '06:00', closeTime: '20:00', address: '黃大仙沙田坳道', reason: '感受香港精神地標，可按體力行至回歸亭俯瞰九龍半島景色。', vibes: ['crazy', 'photo'], tier: 4 },
  ],
  觀塘區: [
    { name: '觀塘海濱花園與反轉天橋底', category: '打卡', openTime: '00:00', closeTime: '23:59', address: '觀塘海濱道 80 號', reason: '飽覽啟德郵輪碼頭與港島東海岸線，夜晚燈光塔與噴霧步道極有氣氛。', vibes: ['chill', 'date', 'photo'], tier: 1 },
    { name: '觀塘工廈特色主題餐廳／樓上 Café', category: '餐廳', openTime: '11:30', closeTime: '21:30', address: '觀塘巧明街／開源道工廈', reason: '觀塘工廈出名臥虎藏龍，空間寬敞又多創意料理與手工甜品。', vibes: ['food', 'chill', 'date'], tier: 2 },
    { name: '鯉魚門海鮮街與石礦場遺址', category: '景點', openTime: '09:00', closeTime: '22:00', address: '油塘鯉魚門海傍道', reason: '穿過傳統海鮮村走入百年石礦場，奇岩怪石配無敵海景與燈塔，超有探險感。', vibes: ['photo', 'crazy', 'food'], tier: 3, surpriseHint: '行過漁村小巷盡頭，竟然隱藏住百年石礦場同海邊紅燈塔' },
    { name: '工廈室內冒險體驗（密室／保齡／射箭）', category: '活動', openTime: '12:00', closeTime: '22:00', address: '觀塘鴻圖道一帶工廈', reason: '觀塘工廈集合全港最齊全室內玩樂活動，落雨定大熱天都可以玩到盡。', vibes: ['crazy', 'date'], tier: 3 },
    { name: '裕民坊 YM² 懷舊市集區', category: '購物', openTime: '10:00', closeTime: '22:00', address: '觀塘協和街 33 號', reason: '保留舊裕民坊老店元素的新商場，集合多間觀塘街坊老字號小食。', vibes: ['food', 'chill'], tier: 1 },
  ],
  葵青區: [
    { name: '葵涌廣場掃街美食天堂', category: '餐廳', openTime: '11:30', closeTime: '22:00', address: '葵芳葵富路 7 號', reason: '全港最強平民掃街聖地！手抓餅、章魚燒、手搖飲品、班戟由一樓食到三樓。', vibes: ['food', 'crazy'], tier: 1 },
    { name: '青衣公園（落羽松人工湖）', category: '景點', openTime: '05:30', closeTime: '23:30', address: '青衣青敬路 60 號', reason: '歐陸湖景公園，秋冬更有香港罕見的紅葉落羽松倒影，悠閒散步一流。', vibes: ['chill', 'photo', 'date'], tier: 2 },
    { name: '青衣自然徑日落觀景亭', category: '打卡', openTime: '06:00', closeTime: '21:00', address: '青衣寮肚路入口', reason: '輕鬆行 30 分鐘就能直望青馬大橋與汀九橋雙橋日落，攝影迷私藏熱點。', vibes: ['photo', 'crazy', 'date'], tier: 3, surpriseHint: '輕鬆半小時山徑，解鎖香港最壯觀嘅跨海大橋日落機位' },
    { name: '葵芳新都會廣場空中花園', category: '打卡', openTime: '10:00', closeTime: '22:00', address: '葵芳興芳路 223 號', reason: '免費開放的戶外都市農莊與花海平台，行完葵廣過嚟透氣坐低非常舒服。', vibes: ['chill', 'date', 'photo'], tier: 1 },
  ],
  荃灣區: [
    { name: '南豐紗廠 The Mills', category: '藝文', openTime: '10:00', closeTime: '22:00', address: '荃灣白田壩街 45 號', reason: '舊紡織廠完美活化成香港最強文青地標，有展覽、本土選物店同寵物友善 Café。', vibes: ['arts', 'chill', 'photo', 'date'], tier: 1 },
    { name: '三棟屋博物館', category: '藝文', openTime: '10:00', closeTime: '18:00', address: '荃灣古屋里 2 號', reason: '二百年歷史客家圍村法定古蹟，免費參觀香港非物質文化遺產展覽。', vibes: ['arts'], tier: 2 },
    { name: '荃灣路德圍掃街小食', category: '餐廳', openTime: '11:30', closeTime: '22:30', address: '荃灣路德圍一帶', reason: '荃灣街坊美食集中地，車仔麵、煎釀三寶、特色甜品與台式飲品應有盡有。', vibes: ['food', 'crazy'], tier: 1 },
    { name: '荃灣海濱長廊單車與散步徑', category: '景點', openTime: '00:00', closeTime: '23:59', address: '荃灣海安路一帶', reason: '沿藍巴勒海峽望住汀九橋與青衣海景漫步，傍晚涼風習習極度減壓。', vibes: ['chill', 'date', 'photo'], tier: 2 },
    { name: '光板田村彩虹壁畫村', category: '打卡', openTime: '09:00', closeTime: '18:00', address: '荃灣荃錦公路光板田村', reason: '隱藏半山的繽紛彩虹樓梯與壁畫村落，充滿香港鄉郊童話色彩。', vibes: ['photo', 'arts', 'crazy'], tier: 4, surpriseHint: '坐小巴上山五分鐘，走入一條色彩斑斕嘅隱藏壁畫村' },
  ],
  屯門區: [
    { name: '屯門浩和街（港版邁阿密）', category: '打卡', openTime: '00:00', closeTime: '23:59', address: '屯門赤鱲角隧道浩和街', reason: '筆直棕櫚樹大道配大片草地與無遮擋海景日落，影相極有海外度假感。', vibes: ['photo', 'chill', 'date'], tier: 2 },
    { name: '三聖邨海鮮坊', category: '餐廳', openTime: '11:00', closeTime: '22:30', address: '屯門三聖街 6 號', reason: '即揀生猛海鮮再交由酒家加工，必試避風塘炒蟹與芝士焗龍蝦。', vibes: ['food', 'date'], tier: 1 },
    { name: '黃金海岸海濱與市集', category: '景點', openTime: '10:00', closeTime: '22:00', address: '屯門青山公路青山灣段 1 號', reason: '遊艇會海濱長廊配異國風情餐廳，週末更有手作市集，Chill 爆一日。', vibes: ['chill', 'date', 'photo'], tier: 1 },
    { name: '紅橋宵夜與隱世小店區', category: '餐廳', openTime: '11:30', closeTime: '23:30', address: '屯門井財街一帶', reason: '屯門人私藏美食熱點，由文青咖啡店、日式拉麵到地道甜品一應俱全。', vibes: ['food', 'arts'], tier: 3, surpriseHint: '屯門街坊先知嘅美食集中地，藏住唔少超抵食隱世小店' },
  ],
  元朗區: [
    { name: '元朗教育路／又新街美食掃街', category: '餐廳', openTime: '11:00', closeTime: '23:00', address: '元朗又新街一帶', reason: 'B 仔涼粉、手打魚蛋、燒賣、老字號老婆餅，元朗係名副其實的美食宇宙。', vibes: ['food', 'crazy'], tier: 1 },
    { name: '下白泥日落天空之鏡', category: '打卡', openTime: '08:00', closeTime: '20:00', address: '元朗流浮山下白泥', reason: '全港最著名日落勝地，退潮泥灘倒映火紅晚霞，浪漫到極點。', vibes: ['photo', 'date', 'crazy'], tier: 3, surpriseHint: '坐小巴深入香港西北盡頭，等一場如畫嘅泥灘火燒雲日落' },
    { name: '屏山文物徑', category: '藝文', openTime: '09:00', closeTime: '17:00', address: '元朗屏山聚星樓起點', reason: '走訪 600 年歷史聚星樓與鄧氏宗祠，體驗香港最完整新界傳統圍村文化。', vibes: ['arts', 'chill', 'photo'], tier: 2 },
    { name: '錦田紅磚屋與壁畫村', category: '藝文', openTime: '10:00', closeTime: '20:00', address: '元朗錦田祠堂村', reason: '由義工與學生繪製數十幅打卡壁畫，配搭紅磚跳蚤市集與田園 Café。', vibes: ['arts', 'photo', 'chill'], tier: 3 },
  ],
  北區: [
    { name: '流水響水塘（港版輕井澤）', category: '打卡', openTime: '06:00', closeTime: '19:00', address: '粉嶺八仙嶺郊野公園流水響', reason: '平靜湖面倒映落羽松與翠綠山林，環湖徑輕鬆易行，如置身日本森林。', vibes: ['chill', 'photo', 'date'], tier: 2 },
    { name: '聯和墟舊街市與地道冰室', category: '餐廳', openTime: '07:30', closeTime: '20:00', address: '粉嶺聯和墟聯和道', reason: '活化後的懷舊舊街市建築配周邊老字號豬手麵、茶餐廳，充滿老北區風情。', vibes: ['food', 'arts'], tier: 2 },
    { name: '南涌鹿頸海岸漫步', category: '景點', openTime: '07:00', closeTime: '19:00', address: '沙頭角鹿頸路', reason: '沿紅樹林與魚塘欣賞寧靜海灣，仲可以喺鄉村茶座飲杯懷舊凍檸茶。', vibes: ['chill', 'crazy', 'photo'], tier: 4, surpriseHint: '遠離市區繁囂，喺紅樹林魚塘邊歎杯鄉村茶座凍檸茶' },
    { name: '上水古洞／石湖墟特色小店', category: '咖啡店', openTime: '10:00', closeTime: '19:00', address: '上水石湖墟新豐路一帶', reason: '發掘舊墟巷弄內的老式餅家與年輕人開設的特色手沖咖啡小店。', vibes: ['arts', 'food'], tier: 3 },
  ],
  大埔區: [
    { name: '大埔海濱公園與香港回歸紀念塔', category: '景點', openTime: '07:00', closeTime: '22:00', address: '大埔大發街', reason: '全港面積最大公園，登塔俯瞰吐露港無敵海景，草地野餐或放風箏一流。', vibes: ['chill', 'date', 'photo'], tier: 1 },
    { name: '大埔墟熟食中心（街市二樓）', category: '餐廳', openTime: '07:00', closeTime: '22:00', address: '大埔鄉事會街 8 號 2 樓', reason: '香港最強街市熟食中心之一！必試豬扒麵、瓦煲奶茶同滑嫩炸兩。', vibes: ['food'], tier: 1 },
    { name: '香港鐵路博物館', category: '藝文', openTime: '10:00', closeTime: '18:00', address: '大埔墟崇德街 13 號', reason: '1913 年中式舊火車站建築，免費參觀古董蒸氣火車頭與懷舊車廂。', vibes: ['arts', 'photo'], tier: 2 },
    { name: '大美督船灣淡水湖主壩單車遊', category: '活動', openTime: '08:00', closeTime: '20:00', address: '大埔汀角路大美督', reason: '租架單車沿兩公里長堤吹風睇日落，晚上更可順道去附近燒烤。', vibes: ['crazy', 'date', 'chill'], tier: 2 },
    { name: '大埔藝術中心與小白鷺餐廳', category: '咖啡店', openTime: '11:00', closeTime: '21:00', address: '大埔安邦路／紅林路', reason: '歐陸湖畔純白建築打卡餐廳，或者逛逛由舊校舍改建的藝術中心。', vibes: ['arts', 'date', 'photo'], tier: 3, surpriseHint: '坐落湖畔嘅純白歐陸建築，影相好似去咗歐洲度假' },
  ],
  沙田區: [
    { name: '香港文化博物館', category: '藝文', openTime: '10:00', closeTime: '18:00', address: '沙田文林路 1 號', reason: '設有金庸館、李小龍展覽與流行文化展，空間寬敞冷氣足，行足兩小時都不悶。', vibes: ['arts', 'chill'], tier: 1 },
    { name: '城門河單車徑漫遊', category: '活動', openTime: '07:00', closeTime: '22:00', address: '沙田公園至科學園沿岸', reason: '平緩安全又景致開揚的河岸單車徑，可一路踩到吐露港吹海風。', vibes: ['chill', 'crazy', 'date'], tier: 1 },
    { name: '大圍文青咖啡小店街區', category: '咖啡店', openTime: '09:30', closeTime: '19:30', address: '大圍積福街／積信街一帶', reason: '大圍近年成為新界東最強 Café 戰區，手工貝果、精品手沖與手打烏冬極高質。', vibes: ['chill', 'arts', 'food'], tier: 2 },
    { name: '陳根記／沙田地道大牌檔', category: '餐廳', openTime: '11:30', closeTime: '22:30', address: '沙田石門京瑞廣場', reason: '招牌 Wasabi 手撕雞、芒果一口脆同鑊氣小炒，沙田必食經典。', vibes: ['food', 'crazy'], tier: 2 },
    { name: '萬佛寺（千佛階梯）', category: '景點', openTime: '09:00', closeTime: '17:00', address: '沙田排頭村 220 號', reason: '沿途 400 級樓梯兩旁排列過百尊表情各異的金身羅漢，極具奇觀震撼力。', vibes: ['photo', 'crazy', 'arts'], tier: 4, surpriseHint: '行上四百級山路，兩旁數百尊表情鬼馬嘅金身塑像迎接你' },
  ],
  西貢區: [
    { name: '西貢海濱長廊與海鮮街', category: '餐廳', openTime: '11:00', closeTime: '22:00', address: '西貢海傍街', reason: '望住漁船買新鮮海鮮即場烹調，或者在海傍歎杯咖啡，充滿慢活度假氣息。', vibes: ['food', 'chill', 'date'], tier: 1 },
    { name: '西貢舊墟小巷文青小店', category: '藝文', openTime: '11:00', closeTime: '19:00', address: '西貢市場街及普通道內巷', reason: '色彩繽紛的低矮村屋巷弄隱藏精品咖啡、手作陶器、精釀啤酒與烘焙麵包店。', vibes: ['arts', 'chill', 'photo'], tier: 2 },
    { name: '橋咀洲連島沙洲（搭街渡）', category: '活動', openTime: '09:00', closeTime: '17:30', address: '西貢公眾碼頭乘街渡 15 分鐘', reason: '退潮時可徒步走過天然連島沙洲，欣賞世界地質公園奇特「菠蘿包石」。', vibes: ['crazy', 'photo', 'date'], tier: 3, surpriseHint: '喺碼頭搭 15 分鐘街渡，行過退潮先出現嘅神秘連島沙洲' },
    { name: '西貢海下灣／獅子會自然教育中心', category: '景點', openTime: '09:30', closeTime: '16:30', address: '西貢蕉坑', reason: '免費自然生態公園與打卡蜻蜓池，適合輕鬆親親大自然。', vibes: ['chill', 'photo'], tier: 3 },
  ],
  離島區: [
    { name: '長洲東灣海灘與北眺亭', category: '景點', openTime: '07:00', closeTime: '21:00', address: '長洲東灣路', reason: '搭船 35 分鐘即刻進入離島慢活模式，吹海風踩單車再上山望全景。', vibes: ['chill', 'date', 'photo'], tier: 1 },
    { name: '長洲掃街（大魚蛋、芒果糯米糍、平安包）', category: '餐廳', openTime: '10:00', closeTime: '21:00', address: '長洲新興海傍街一帶', reason: '離島經典必食三寶，邊行海旁邊掃街最有滿足感。', vibes: ['food', 'crazy'], tier: 1 },
    { name: '長洲張保仔洞探險', category: '活動', openTime: '08:00', closeTime: '18:00', address: '長洲西灣', reason: '拎住手機電筒鑽入狹窄天然海蝕洞，體驗海盜藏寶傳說的刺激感！', vibes: ['crazy', 'photo'], tier: 3, surpriseHint: '開著手機電筒捐入窄窄嘅海邊岩洞，體驗傳說中嘅海盜藏寶秘道' },
    { name: '大澳水鄉棚屋與虎山觀景台', category: '打卡', openTime: '09:00', closeTime: '19:00', address: '大嶼山大澳吉慶街', reason: '東方威尼斯水上棚屋、炭燒雞蛋仔與蝦醬香氣，感受最獨特香港水鄉文化。', vibes: ['arts', 'photo', 'food'], tier: 2 },
    { name: '南丫島榕樹灣海邊 Café', category: '咖啡店', openTime: '10:00', closeTime: '20:00', address: '南丫島榕樹灣大街', reason: '無車小島配異國風情海景小店，點一杯凍飲睇書發呆，徹底放空。', vibes: ['chill', 'arts', 'date'], tier: 3 },
  ],
};

export function resolveDistrict(selection) {
  if (selection === 'random_all') {
    return ALL_DISTRICTS[Math.floor(Math.random() * ALL_DISTRICTS.length)];
  }
  const regionGroup = HK_DISTRICTS.find((g) => `random_${g.regionKey}` === selection);
  if (regionGroup) {
    return regionGroup.districts[Math.floor(Math.random() * regionGroup.districts.length)];
  }
  return ALL_DISTRICTS.includes(selection) ? selection : '深水埗區';
}

export function timeToMinutes(hhmm) {
  const [h, m] = String(hhmm || '11:00').split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function minutesToTime(totalMinutes) {
  const clamped = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function calculateRecommendedStopCount(durationMinutes) {
  const hours = durationMinutes / 60;
  if (hours <= 3) return 2;
  if (hours <= 4.5) return 3;
  if (hours <= 6.5) return 4;
  if (hours <= 8.5) return 5;
  if (hours <= 10.5) return 6;
  return 7;
}

export function getChineseWeekday(dateStr) {
  const days = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const d = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(d.getTime())) return '星期六';
  return days[d.getDay()];
}

// Local smart demo itinerary generator when Cloudflare AI binding is not yet attached
export function generateLocalDemoItinerary(params) {
  const {
    district,
    weekday,
    startTime,
    endTime,
    stopCount,
    styles,
    randomness,
    surprise,
    excludePlaces = [],
    lockedStops = [],
    rerollIndex = -1,
  } = params;

  const pool = [...(DISTRICT_PLACES[district] || DISTRICT_PLACES['深水埗區'])];
  const styleIds = new Set(styles || []);
  const startMin = timeToMinutes(startTime);
  const endMin = Math.max(startMin + 90, timeToMinutes(endTime));
  const totalMin = endMin - startMin;

  const targetCount = Math.min(stopCount, Math.max(2, pool.length));
  const lockedMap = new Map(lockedStops.map((s) => [s.index, s]));

  // Score places based on style match, randomness tier, and exclusion
  const scored = pool.map((p) => {
    let score = Math.random() * (0.8 + randomness * 0.6);
    if (p.vibes && p.vibes.some((v) => styleIds.has(v))) score += 2.2;
    const tierDist = Math.abs((p.tier || 2) - randomness);
    score += Math.max(0, 2 - tierDist * 0.5);
    if (excludePlaces.includes(p.name)) score -= 3.5;
    return { place: p, score };
  });
  scored.sort((a, b) => b.score - a.score);

  const chosen = [];
  const usedNames = new Set(lockedStops.map((s) => s.name));
  const slotDuration = Math.floor(totalMin / targetCount);
  const travelBuffer = targetCount > 1 ? 15 : 0;

  for (let i = 0; i < targetCount; i++) {
    const sMin = startMin + i * slotDuration + (i > 0 ? Math.min(10, travelBuffer) : 0);
    const eMin = i === targetCount - 1 ? endMin : startMin + (i + 1) * slotDuration;

    if (lockedMap.has(i) && i !== rerollIndex) {
      chosen.push({ ...lockedMap.get(i), _lockedKeep: true, _sMin: sMin, _eMin: eMin });
      continue;
    }
    // Prefer candidates that are open during [sMin, eMin]
    const openMatch = scored.find((item) => {
      if (usedNames.has(item.place.name)) return false;
      const oMin = timeToMinutes(item.place.openTime);
      const cMin = timeToMinutes(item.place.closeTime);
      return oMin <= sMin && cMin >= eMin;
    });
    const fallbackMatch = scored.find((item) => !usedNames.has(item.place.name));
    const candidate = openMatch || fallbackMatch;
    if (candidate) {
      usedNames.add(candidate.place.name);
      chosen.push({ ...candidate.place, _sMin: sMin, _eMin: eMin });
    }
  }

  // Pick 1 surprise index if surprise is enabled
  let surpriseIdx = -1;
  if (surprise && chosen.length >= 2) {
    const withHint = chosen.findIndex((c, idx) => idx > 0 && c.surpriseHint && !c._lockedKeep);
    surpriseIdx = withHint !== -1 ? withHint : Math.min(chosen.length - 1, Math.floor(chosen.length / 2));
  }

  const stops = chosen.map((item, idx) => {
    const sMin = item._sMin;
    const eMin = item._eMin;
    const isSurprise = idx === surpriseIdx;

    if (item._lockedKeep) {
      return {
        ...item,
        startTime: minutesToTime(sMin),
        endTime: minutesToTime(eMin),
      };
    }

    return {
      id: `demo-${Date.now()}-${idx}`,
      name: item.name,
      category: item.category,
      startTime: minutesToTime(sMin),
      endTime: minutesToTime(eMin),
      openTime: item.openTime,
      closeTime: item.closeTime,
      hoursNote: `${weekday}一般營業 ${item.openTime}–${item.closeTime}（出發前可按地圖核實）`,
      reason: item.reason,
      address: item.address,
      mapQuery: `${item.name} ${district} 香港`,
      travelFromPrev:
        idx === 0
          ? '行程起點'
          : idx % 2 === 1
          ? `步行約 ${6 + ((idx * 3) % 7)} 分鐘`
          : `搭港鐵／小巴約 ${10 + ((idx * 4) % 8)} 分鐘`,
      isSurprise,
      surpriseHint: isSurprise
        ? item.surpriseHint || `距離上一站只需幾分鐘・專為今次「${district}」行程藏起嘅隱藏亮點！`
        : '',
    };
  });

  const styleLabels = STYLE_OPTIONS.filter((s) => styleIds.has(s.id)).map((s) => s.label);
  const titleStyle = styleLabels[0] || '即興漫遊';

  return {
    mode: 'local_demo',
    modelUsed: '本地香港 18 區示範引擎（部署至 Cloudflare Pages 即自動啟用 gpt-oss-120b）',
    itinerary: {
      title: `${district}・${titleStyle}隨機提案`,
      summary: `涵蓋 ${stops.length} 個順路站點，由 ${startTime} 玩到 ${endTime}，發掘不一樣的 ${district}。`,
      district,
      stops,
    },
  };
}
