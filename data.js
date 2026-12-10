// 小观 ♥ 琪琪 · 球球 & 福福像素猫猫纪念小岛 数据配置
// 后续新增照片/猫咪照时，只需把图片放进 assets/photos/ 或 assets/cats/ 并在对应数组里追加条目即可

window.ISLAND_DATA = {
  couple: {
    leftName: "小观",
    rightName: "琪琪",
    startDate: "2026-10-18",
    islandTitle: "只属于我们的",
    islandSubtitle: "猫猫纪念小岛",
    splashDesc: "球球和福福在岛上等我们，一起回家，也一起发现新的小心意。",
    cats: [
      {
        id: "qiuqiu",
        name: "球球",
        coat: "tuxedo", // 黑白长毛礼服猫：黑毛白胸口、白口鼻粉鼻头、金色大眼睛
        photo: "assets/cats/qiuqiu_01.jpg",
        personality: "穿着白围兜的黑白礼服猫，金色大眼睛亮晶晶的巡岛监工",
        lines: [
          "喵～ 球球宣布：今天也要一起打游戏！",
          "呼噜呼噜… 球球甩着蓬松黑尾巴蹭了蹭小观和琪琪的裤脚。",
          "喵呜！球球已经替你们记住 10 月 18 日相遇，还有 11 月 29 日摩天轮啦！",
          "（球球睁着金色大眼睛盯着你）摸摸白围兜可以解锁今日份好运哦～",
          "12 月 5 号去小观家做客时本喵还有点害羞不敢吃饭，下次去一定大吃特吃！喵！",
          "福福在偷看你们牵手，球球也看到了！喵！"
        ]
      },
      {
        id: "fufu",
        name: "福福",
        coat: "silver_tabby", // 银灰美短虎斑：浅灰底黑色经典虎斑、黄绿大眼、环纹尾巴
        photo: "assets/cats/fufu_01.jpg",
        personality: "爱在窗台、书桌和被窝间闪现的银灰虎斑福气小猫",
        lines: [
          "咪～ 福福祝你们每天都顺顺利利、开开心心！",
          "福福从洗衣机里探出头：闻到小鱼干和甜甜的味道啦～",
          "喵！打瓦别红温，打完记得来抱抱福福。",
          "（福福仰躺露出小斑点肚皮）听说你们在摩天轮上正式在一起啦，恭喜恭喜～",
          "点点天上的星星，福福陪你们把心愿连成爱心！"
        ]
      }
    ]
  },

  // 时光码头：11张真实往日船票（对应 11 个已核验的相遇与相爱里程碑）
  tickets: [
    {
      no: "01",
      date: "2026-10-18 · 22:48 → 10-19",
      title: "初次相遇 ·「带我一起打游戏吧」",
      route: "青藤码头 ⇄ 峡谷初遇",
      note: "10 月 18 日 22:48 匹配成功；19 日下午第一次正式对话，你说「如果可以 带我一起打游戏吧」「但我很久很久没有玩了，很菜」。故事就从这一句开始了。",
      tag: "起点",
      chatImage: "assets/chats/chat_01_first_match.jpg"
    },
    {
      no: "02",
      date: "2026-10-22 · 22:15",
      title: "第一次一起打游戏",
      route: "召唤师峡谷 ⇄ 第一次双排",
      note: "第一次组队开黑！从这晚起，打游戏多了一个最想拉进房间的人。",
      tag: "首局开黑",
      chatImage: "assets/chats/chat_02_first_lol_1.jpg"
    },
    {
      no: "03",
      date: "2026-10-24 · 01:50 - 02:57",
      title: "第一次深夜连麦看 LOL S16 瑞士轮",
      route: "YY 1460988521 ⇄ 凌晨星夜",
      note: "10 月 23 日晚先一起打游戏，跨过零点钻进 YY 频道 1460988521，一起守着 S16 瑞士轮首日。耳机里的声音比比赛更让人清醒。",
      tag: "深夜连麦",
      chatImage: "assets/chats/chat_03_s16_watch_1.jpg"
    },
    {
      no: "04",
      date: "2026-10-27 · 18:29 - 21:09",
      title: "第一次一起打瓦（无畏契约）",
      route: "峡谷转场 ⇄ 瓦罗兰特",
      note: "从召唤师峡谷一路转战无畏契约！不管是输是赢，只要在同一个语音里，连白给都变得很好笑。",
      tag: "双排打瓦",
      chatImage: "assets/chats/chat_04_first_val_1.jpg"
    },
    {
      no: "05",
      date: "2026-11-07",
      title: "第一次线下见面",
      route: "屏幕两端 ⇄ 真实世界",
      note: "终于从语音和文字走进了同一个画面里。聊了这么多天，见到真人的那一刻，所有期待都有了落点，还拍下了超可爱的双人三连拍。",
      tag: "奔现日",
      chatImage: "assets/photos/couple_01_1107_photobooth.jpg"
    },
    {
      no: "06",
      date: "2026-11-14 · 凌晨 & 白天",
      title: "线下看 S 赛决赛 & 第一次牵手",
      route: "S16 决赛现场 ⇄ 掌心温度",
      note: "凌晨一起在线下看完 S 赛决赛、在夺冠时刻十指紧扣，同一天我们迎来了第一次牵手。冠军只有一个，但那天赢麻了的人是我们。",
      tag: "第一次牵手",
      chatImage: "assets/photos/couple_02_1114_hand_in_hand.jpg"
    },
    {
      no: "07",
      date: "2026-11-19",
      title: "第一次一起线上听歌",
      route: "同频耳机 ⇄ 晚风歌单",
      note: "2026 年 11 月 19 日，我们第一次在线上一起听歌。同一首旋律在两副耳机里同步响起的时候，连距离都变得很近。",
      tag: "同频听歌",
      chatImage: ""
    },
    {
      no: "08",
      date: "2026-11-21",
      title: "挽手臂 · 倚靠着睡觉和打游戏",
      route: "秋日微风 ⇄ 靠在你肩上",
      note: "自然地挽起手臂，累了就倚靠在一起打盹、继续打游戏。不需要刻意找话题，待在彼此身边就已经很安心。",
      tag: "心安时刻",
      chatImage: ""
    },
    {
      no: "09",
      date: "2026-11-28 · 白天 & 夜晚",
      title: "一起去佛山玩 · 同住酒店安稳入眠",
      route: "佛山出游 ⇄ 温柔晚安",
      note: "11 月 28 日一起出发去佛山玩了一整天，晚上并肩在酒店里盖着被子安安静静地睡觉。什么都没发生，却比什么都让人心安，原来纯粹地待在一起就这么踏实。",
      tag: "佛山出游",
      chatImage: ""
    },
    {
      no: "10",
      date: "2026-11-29 · 佛山欢乐海岸",
      title: "佛山欢乐海岸摩天轮 · 我们正式在一起了",
      route: "佛山欢乐海岸 ⇄ 摩天轮之巅",
      note: "11 月 29 日一起在佛山欢乐海岸玩了一整天——划蓝色小船、打激光 CS、逛仁信老铺双皮奶、落花下牵手。夜幕降临后坐上缓缓升空的摩天轮，在玻璃窗前拉勾戴上戒指，正式确定了关系！",
      tag: "正式在一起",
      chatImage: "assets/photos/couple_10_1129_ferris_selfie.jpg"
    },
    {
      no: "11",
      date: "2026-12-05 晚 → 12-06",
      title: "琪琪带着球球来家里做客",
      route: "大扫除的家 ⇄ GTA6 & 兔子睡衣",
      note: "12 月 5 号晚上你带着球球来我家做客！为了迎接你，我提前搞了好久卫生，准备了大闸蟹、大虾和牛排鸡蛋三明治——结果牛排煎得有点问题完全咬不动哈哈哈哈。小球球刚来还有点胆怯，待了好久不敢吃东西，还跳到冰箱顶上暗中观察，后面才慢慢趴在床边伸懒腰自己玩。深夜我们一起玩 GTA6 玩到凌晨两点多，换上你新送的兔子睡衣，就一起香香睡觉啦。",
      tag: "家里做客",
      chatImage: "assets/cats/qiuqiu_04_home_fridge.jpg"
    }
  ],

  // 回忆照相馆：老式胶卷（合照与日常优先展示，含真实青藤名场面截图与球球福福猫照）
  photos: [
    {
      id: "m1",
      date: "2026.11.07",
      caption: "第一次见面的双人三连拍！鼓腮、托脸、比耶，每一格都超开心",
      category: "合照与日常",
      src: "assets/photos/couple_01_1107_photobooth.jpg"
    },
    {
      id: "m2",
      date: "2026.11.14",
      caption: "第一次牵手的纪念——十指交扣，从这一刻起把彼此抓牢",
      category: "合照与日常",
      src: "assets/photos/couple_02_1114_hand_in_hand.jpg"
    },
    {
      id: "m3",
      date: "2026.11.14 · S16 决赛",
      caption: "线下一起看 S16 决赛的夺冠时刻，灯光亮起时我们正牵着手",
      category: "合照与日常",
      src: "assets/photos/couple_03_s16_champions_1.jpg"
    },
    {
      id: "m4",
      date: "2026.11.14 · 捧杯瞬间",
      caption: "大银幕上是捧起冠军奖杯的欢呼，镜头前是属于我们的双人纪念",
      category: "合照与日常",
      src: "assets/photos/couple_04_s16_champions_2.jpg"
    },
    {
      id: "m5",
      date: "2026.11.29 · 佛山欢乐海岸",
      caption: "坐上蓝色游船！穿着救生衣笑得超开心，后面是湖面和红心框",
      category: "合照与日常",
      src: "assets/photos/couple_05_1129_boat_selfie.jpg"
    },
    {
      id: "m6",
      date: "2026.11.29 · 琪琪船长",
      caption: "琪琪握着方向盘开船看远处摩天轮！蓝天湖水和树林都好好看",
      category: "合照与日常",
      src: "assets/photos/couple_06_1129_qiqi_steering.jpg"
    },
    {
      id: "m7",
      date: "2026.11.29 · 摩天轮全景",
      caption: "白天的欢乐海岸摩天轮，晚上我们就在里面正式确定了关系",
      category: "合照与日常",
      src: "assets/photos/couple_07_1129_ferris_day.jpg"
    },
    {
      id: "m8",
      date: "2026.11.29 · 双人 CS",
      caption: "室内激光枪战并肩作战！戴着发光背心拿好装备先合一张影",
      category: "合照与日常",
      src: "assets/photos/couple_08_1129_laser_tag.jpg"
    },
    {
      id: "m9",
      date: "2026.11.29 · 仁信双皮奶",
      caption: "逛顺德欢乐海岸打卡百年老字号「仁信老铺」双皮奶！",
      category: "合照与日常",
      src: "assets/photos/couple_15_1129_renxin_milk.jpg"
    },
    {
      id: "m10",
      date: "2026.11.29 · 落花牵手",
      caption: "铺满粉色花瓣的小路上低头看脚边，两只手一直紧紧牵在一起",
      category: "合照与日常",
      src: "assets/photos/couple_09_1129_petals_hand.jpg"
    },
    {
      id: "m11",
      date: "2026.11.29 · 摩天轮夜晚",
      caption: "摩天轮轿厢里的蓝紫夜色！靠在一起笑起来就是正式确认关系的一刻",
      category: "合照与日常",
      src: "assets/photos/couple_10_1129_ferris_selfie.jpg"
    },
    {
      id: "m12",
      date: "2026.11.29 · 摩天轮与戒指",
      caption: "彩灯闪烁的摩天轮前，两只戴着戒指的手交叠在一起",
      category: "合照与日常",
      src: "assets/photos/couple_11_1129_ferris_rings.jpg"
    },
    {
      id: "m13",
      date: "2026.11.29 · 摩天轮拉勾",
      caption: "在心形灯饰的摩天轮高空里拉勾约定——连手表表盘都是猫猫壁纸！",
      category: "合照与日常",
      src: "assets/photos/couple_12_1129_ferris_pinky.jpg"
    },
    {
      id: "m14",
      date: "2026.11.29 · 夜空与告白",
      caption: "「天空闪过灿烂花火，和你不再为爱奔波」——摩天轮玻璃前举起戴着戒指的手",
      category: "合照与日常",
      src: "assets/photos/couple_13_1129_ferris_lyrics.jpg"
    },
    {
      id: "m15",
      date: "2026.11.29 · 粉色箭头",
      caption: "路过粉色霓虹路牌时的搞怪合影，两个小戒指亮晶晶的",
      category: "合照与日常",
      src: "assets/photos/couple_14_1129_marriage_sign.jpg"
    },
    {
      id: "p1",
      date: "2026.10.19",
      caption: "「如果可以 带我一起打游戏吧」——一切心动的开场白",
      category: "聊天名场面",
      src: "assets/chats/chat_01_first_match.jpg"
    },
    {
      id: "p2",
      date: "2026.10.22",
      caption: "第一次一起打游戏，开启我们的双排主线！",
      category: "聊天名场面",
      src: "assets/chats/chat_02_first_lol_1.jpg"
    },
    {
      id: "p3",
      date: "2026.10.22",
      caption: "开黑后的余温，原来一起打游戏可以这么开心",
      category: "聊天名场面",
      src: "assets/chats/chat_02_first_lol_2.jpg"
    },
    {
      id: "p4",
      date: "2026.10.24",
      caption: "凌晨一点多在 YY 1460988521 一起看 LOL S16 瑞士轮",
      category: "聊天名场面",
      src: "assets/chats/chat_03_s16_watch_1.jpg"
    },
    {
      id: "p5",
      date: "2026.10.24",
      caption: "聊到凌晨快三点，瑞士轮首日的专属熬夜搭子",
      category: "聊天名场面",
      src: "assets/chats/chat_03_s16_watch_2.jpg"
    },
    {
      id: "p6",
      date: "2026.10.27",
      caption: "第一次一起打无畏契约，新的双排战场解锁！",
      category: "聊天名场面",
      src: "assets/chats/chat_04_first_val_1.jpg"
    },
    {
      id: "p7",
      date: "2026.10.27",
      caption: "打完瓦继续碎碎念，越聊越上头",
      category: "聊天名场面",
      src: "assets/chats/chat_04_first_val_2.jpg"
    },
    {
      id: "c1",
      date: "球球 · 岛主一号",
      caption: "球球本喵！黑毛白围兜 + 金色大眼睛 + 粉嫩小鼻子，超有礼服猫气质",
      category: "球球 & 福福",
      src: "assets/cats/qiuqiu_01.jpg"
    },
    {
      id: "c2",
      date: "球球 · 委屈巴巴",
      caption: "戴着伊丽莎白圈的球球，圆溜溜的金色大眼睛写满了「快给我加罐头」",
      category: "球球 & 福福",
      src: "assets/cats/qiuqiu_02.jpg"
    },
    {
      id: "c3",
      date: "福福 · 颜值特写",
      caption: "福福高清大头照！银灰虎斑纹路 + 透亮黄绿眼眸，镜头感满分",
      category: "球球 & 福福",
      src: "assets/cats/fufu_01.jpg"
    },
    {
      id: "c4",
      date: "福福 · 洗衣机探险",
      caption: "「报告！福福已成功占领洗衣机观察哨！」两只小爪搭在边缘太乖了",
      category: "球球 & 福福",
      src: "assets/cats/fufu_02.jpg"
    },
    {
      id: "c5",
      date: "福福 · 书桌陪画",
      caption: "端坐在向日葵桌布上的福福，像一位认真监工的小画家",
      category: "球球 & 福福",
      src: "assets/cats/fufu_03.jpg"
    },
    {
      id: "c6",
      date: "福福 · 窗台望风",
      caption: "坐在暖黄窗帘间的窗台小猫，垂着环纹大尾巴等你们回家",
      category: "球球 & 福福",
      src: "assets/cats/fufu_04.jpg"
    },
    {
      id: "c7",
      date: "福福 · 被窝小团子",
      caption: "陷在软绵绵被窝里的福福，经典的银虎斑蝴蝶背纹超清晰",
      category: "球球 & 福福",
      src: "assets/cats/fufu_05.jpg"
    },
    {
      id: "c8",
      date: "福福 · 翻肚皮卖萌",
      caption: "四脚朝天露出斑点小肚皮，还偷偷吐了一点点粉舌头！",
      category: "球球 & 福福",
      src: "assets/cats/fufu_06.jpg"
    },
    {
      id: "c9",
      date: "福福 · 架上哈气",
      caption: "高居木架上的福福：守好领地，气场不能输！",
      category: "球球 & 福福",
      src: "assets/cats/fufu_07.jpg"
    },
    {
      id: "c10",
      date: "2026.12.05 · 球球来做客",
      caption: "刚来小观家做客还有点小紧张，乖乖趴在金窗帘前面警惕巡视",
      category: "球球 & 福福",
      src: "assets/cats/qiuqiu_03_home_curtain.jpg"
    },
    {
      id: "c11",
      date: "2026.12.05 · 冰箱巡视官",
      caption: "偷偷跳上冰箱顶从高处往下偷看——两只白手套搭在边上太萌啦",
      category: "球球 & 福福",
      src: "assets/cats/qiuqiu_04_home_fridge.jpg"
    },
    {
      id: "c12",
      date: "2026.12.05 · 茶几小探索",
      caption: "鼓起勇气探索玻璃茶几！身后是棋盘、逗猫激光笔和暖居小绿植",
      category: "球球 & 福福",
      src: "assets/cats/qiuqiu_06_home_table.jpg"
    },
    {
      id: "c13",
      date: "2026.12.05 · 沙发顶猫猫",
      caption: "慢慢熟络起来后占领了沙发靠背，顺便检查冰箱门上的贴纸",
      category: "球球 & 福福",
      src: "assets/cats/qiuqiu_05_home_sofa.jpg"
    },
    {
      id: "c14",
      date: "2026.12.05 · 床边大长条",
      caption: "完全放松下来！在床边伸个超级舒展的大长懒腰，还仰头看镜头",
      category: "球球 & 福福",
      src: "assets/cats/qiuqiu_07_home_stretch.jpg"
    }
  ],

  // 悄悄话灯塔：给琪琪的一封信
  letter: {
    to: "TO 琪琪",
    salutation: "亲爱的琪琪：",
    paragraphs: [
      "想了很久，要怎么把我们从 10 月 18 日开始的这些瞬间好好留下来。后来觉得，干脆建一座只属于我们的像素猫猫小岛，让球球和福福也在岛上陪着我们慢慢逛。",
      "回头翻看记录才发现，那些以为只是随口的瞬间，其实都在发光——10 月 19 日你问我能不能带你一起打游戏，10 月 22 日我们第一次一起组队开黑，10 月 24 日凌晨我们在 YY 连麦守着 S16 瑞士轮，10 月 27 日一起转战无畏契约。",
      "再到 11 月 7 日第一次真正见到你，11 月 14 日凌晨线下一起看 S 赛决赛、牵起你的手，11 月 19 日第一次在线上一起听歌，11 月 21 日挽着手臂、倚靠在一起睡觉和打游戏。然后就是 11 月 28 日一起去佛山玩、晚上安稳地并肩睡在酒店里，11 月 29 日在佛山欢乐海岸划船、打激光 CS、吃双皮奶，晚上在摩天轮里拉勾戴上戒指、正式确定了关系。",
      "上周末（12 月 5 日到 6 日）你第一次带着球球来我家做客，我提前打扫了好久卫生，兴冲冲地准备了大闸蟹、大虾和牛排鸡蛋三明治——虽然牛排煎得完全咬不动哈哈哈哈，胆怯的小球球也在角落里观望了好久才肯自己玩，但有你和球球在房间里走来走去的样子，瞬间就觉得家变得好热闹好温暖。后面我们一起玩 GTA6 玩到凌晨两点多，换上你新送的兔子睡衣，窝在一起安稳入睡，真是超级幸福的一晚。",
      "短短一个多月，从线上双排到佛山夜风、摩天轮下的心意相通，再到家里这一顿有点翻车却超开心的晚餐，已经攒下了好多让我嘴角上扬的画面。以后的日子，一起打更多局游戏，我也会好好练练煎牛排，把好多普通日子过成纪念日吧。"
    ],
    sign: "小观",
    date: "2026-12-07"
  },

  // 双人小屋：房间里的 5 个可互动小物件
  cabinItems: [
    {
      id: "pc",
      icon: "💻",
      title: "双排电脑桌",
      subtitle: "LOL · 无畏契约 · YY 1460988521",
      content: "电脑上贴着一张便签：\n「10.22 第一次一起打游戏；10.24 凌晨连麦看 S16；10.27 首战打瓦；12.05 在家一起玩 GTA6 到凌晨两点多。下一次开黑随时叫我，位置永远留给你。」"
    },
    {
      id: "cat_tree",
      icon: "🐾",
      title: "球球 & 福福的猫爬架",
      subtitle: "黑白礼服球球 · 银灰虎斑福福",
      content: "猫爬架顶层已经挂好两位主子的专属相框啦！除了穿着白围兜、金眼亮晶晶的球球和银灰虎斑福福，现在还新收录了 12 月 5 号球球来家里做客时趴在冰箱顶偷看的萌照！",
      photos: [
        { name: "球球", src: "assets/cats/qiuqiu_01.jpg" },
        { name: "球球冰箱巡视", src: "assets/cats/qiuqiu_04_home_fridge.jpg" },
        { name: "福福", src: "assets/cats/fufu_01.jpg" }
      ]
    },
    {
      id: "bookshelf",
      icon: "📖",
      title: "回忆书架",
      subtitle: "收录 105 张青藤聊天记录精华",
      content: "翻开第一页写着：\n2026-10-18 22:48 匹配成功。\n虽然你说自己「很久很久没有玩了，很菜」，但其实和你一起玩的每一局都特别好玩。"
    },
    {
      id: "camera",
      icon: "📷",
      title: "胶片小相机",
      subtitle: "11.07 · 11.14 · 11.29 佛山欢乐海岸 · 12.05 做客",
      content: "取景框里存着我们一路走来最珍贵的画面：\n① 11 月 7 日第一次见面三连拍\n② 11 月 14 日第一次牵手 & 线下看 S16 决赛夺冠\n③ 11 月 19 日第一次线上听歌 · 11 月 21 日挽手臂依偎\n④ 11 月 28 日一起去佛山玩，晚上在酒店安安静静地睡了一觉\n⑤ 11 月 29 日佛山欢乐海岸划船、激光 CS、仁信双皮奶，晚上在摩天轮里拉勾戴戒指正式在一起！\n⑥ 12 月 5 日-6 日 琪琪带球球来家里做客，吃完大闸蟹大虾和咬不动的牛排三明治，一起玩 GTA6 到两点多，换上兔子睡衣睡觉啦",
      photos: [
        { name: "11.07 双人三连拍", src: "assets/photos/couple_01_1107_photobooth.jpg" },
        { name: "11.14 第一次牵手", src: "assets/photos/couple_02_1114_hand_in_hand.jpg" },
        { name: "11.29 摩天轮合影", src: "assets/photos/couple_10_1129_ferris_selfie.jpg" },
        { name: "11.29 摩天轮拉勾", src: "assets/photos/couple_12_1129_ferris_pinky.jpg" },
        { name: "11.29 游船合照", src: "assets/photos/couple_05_1129_boat_selfie.jpg" },
        { name: "12.05 球球冰箱顶", src: "assets/cats/qiuqiu_04_home_fridge.jpg" }
      ]
    },
    {
      id: "plant",
      icon: "🪴",
      title: "窗台小绿植",
      subtitle: "点一下给它浇浇水",
      content: "小绿植喝饱水啦！今天的心情指数 +100，球球和福福在窗边打了个哈欠。"
    }
  ],

  // 默契小摊：专属两人的趣味问答
  quizzes: [
    {
      q: "10 月 19 日琪琪第一次聊到一起玩时，最经典的一句话是什么？",
      options: [
        "如果可以 带我一起打游戏吧（但我很菜）",
        "快上号，我带你飞",
        "我只看比赛不打游戏"
      ],
      answer: 0,
      reply: "答对啦！就是这句「如果可以 带我一起打游戏吧」，直接开启了我们的双排主线～"
    },
    {
      q: "10 月 24 日凌晨我们一起连麦看 LOL S16 瑞士轮是在哪里？",
      options: [
        "线下电影院",
        "YY 频道 1460988521",
        "网吧五连坐"
      ],
      answer: 1,
      reply: "满分！10 月 23 日晚打完游戏跨零点钻进 YY 1460988521，一直陪看到快三点！"
    },
    {
      q: "哪一天我们既一起线下看了 S 赛决赛，又迎来了「第一次牵手」？",
      options: [
        "11 月 7 日",
        "11 月 14 日",
        "11 月 21 日"
      ],
      answer: 1,
      reply: "没错，就是 11 月 14 日！凌晨看决赛，白天牵手，超级圆满的一天。"
    },
    {
      q: "11 月 29 日晚上，我们在哪里正式确定了关系？",
      options: [
        "佛山欢乐海岸的摩天轮上",
        "召唤师峡谷高地前",
        "海底捞等位区"
      ],
      answer: 0,
      reply: "当然是 11 月 29 日晚上佛山欢乐海岸的摩天轮上！白天划船、打激光 CS、吃双皮奶，晚上在摩天轮里拉勾戴戒指正式在一起，太浪漫啦！"
    },
    {
      q: "12 月 5 日晚上琪琪带球球来家里做客时，小观准备的哪道菜意外翻车「完全咬不动」？",
      options: [
        "大闸蟹",
        "牛排鸡蛋三明治里的牛排",
        "大虾"
      ],
      answer: 1,
      reply: "哈哈哈哈答对啦！大闸蟹和大虾都安排上了，唯独牛排煎得有点问题完全咬不动，下次一定雪耻！"
    },
    {
      q: "这座像素猫猫小岛上，最可爱的两位猫主子叫什么名字？",
      options: [
        "汤圆 & 年糕",
        "球球 & 福福",
        "咪咪 & 橘座"
      ],
      answer: 1,
      reply: "球球和福福表示非常满意，决定赏你两个猫爪印！"
    }
  ],

  // 一起野餐：食物选择
  picnicItems: [
    { id: "milk_tea", icon: "🧋", name: "热乎奶茶", msg: "一人一杯，甜度刚好。" },
    { id: "strawberry", icon: "🍓", name: "草莓小蛋糕", msg: "把最大那颗草莓留给琪琪。" },
    { id: "fish", icon: "🐟", name: "猫条 & 小鱼干", msg: "球球和福福火速冲上了野餐垫！" },
    { id: "skewer", icon: "🍢", name: "牛肉丸（吹凉再吃）", msg: "这次一定先吹凉，绝不烫到舌头哈哈！" },
    { id: "coffee", icon: "☕", name: "熬夜看赛咖啡", msg: "为下一次深夜看比赛提前续杯。" },
    { id: "sandwich", icon: "🥪", name: "元气三明治", msg: "逛完小岛补充能量，继续牵手散步。" }
  ],

  // 星愿观景台：6 颗约定之星（全部点亮连成爱心）
  wishes: [
    { id: 1, title: "给球球和福福拍满一整个相册", desc: "等照片攒齐，把猫猫相册馆塞得满满当当。" },
    { id: 2, title: "再一起赢下 100 局 LOL 和瓦", desc: "不管打什么游戏，永远做你最稳的队友。" },
    { id: 3, title: "再去一次线下看电竞比赛", desc: "把 11.14 的热血和心跳再重温很多次。" },
    { id: 4, title: "一起去吃好多好吃的", desc: "每一顿都慢慢吃，开心最重要。" },
    { id: 5, title: "一起去一次海边看日落", desc: "牵着手吹海风，把合照放进照相馆。" },
    { id: 6, title: "把更多普通日子过成纪念日", desc: "像 11.21 那样，随时可以安心倚靠在彼此身边。" }
  ],

  // 围炉说说话：温暖小纸条
  campfireNotes: [
    "10.18 晚上 22:48，还好那时候我们匹配上了。",
    "10.22 第一次一起打游戏，从那晚起双排就成了最开心的事。",
    "11.07 第一次见面，比想象里还要合拍。",
    "11.14 牵起你的手的时候，心跳比看 S 赛决赛决胜局还快。",
    "11.19 第一次一起线上听歌，耳机里放着同一首歌的感觉太温柔了。",
    "11.21 靠在一起睡觉和打游戏，是我觉得特别放松的时刻。",
    "11.28 一起去佛山玩，晚上并肩在酒店里盖着被子安稳入睡，什么都没发生，却格外心安。",
    "11.29 在佛山欢乐海岸划蓝色小船、打激光 CS、逛仁信双皮奶，晚上在摩天轮上拉勾戴戒指正式确定了关系——从此我们是真的在一起啦！",
    "12.05-06 琪琪带球球来家里做客，大扫除 + 大闸蟹 + 大虾 + 完全咬不动的牛排三明治，还有害羞不敢吃饭的球球，后面玩 GTA6 到两点多换上兔子睡衣一起睡觉，超幸福。",
    "球球和福福已经盖章认证：这里就是你们的秘密基地！"
  ]
};
