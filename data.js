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
          "喵呜！球球已经替你们记住 10 月 18 日啦。",
          "（球球睁着金色大眼睛盯着你）摸摸白围兜可以解锁今日份好运哦～",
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
          "（福福仰躺露出小斑点肚皮）11 月 21 日靠在一起睡觉的样子好暖呀。",
          "点点天上的星星，福福陪你们把心愿连成爱心！"
        ]
      }
    ]
  },

  // 时光码头：8张真实往日船票（对应 8 个已核验的相遇里程碑）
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
    }
  ],

  // 悄悄话灯塔：给琪琪的一封信
  letter: {
    to: "TO 琪琪",
    salutation: "亲爱的琪琪：",
    paragraphs: [
      "想了很久，要怎么把我们从 10 月 18 日开始的这些瞬间好好留下来。后来觉得，干脆建一座只属于我们的像素猫猫小岛，让球球和福福也在岛上陪着我们慢慢逛。",
      "回头翻看记录才发现，那些以为只是随口的瞬间，其实都在发光——10 月 19 日你问我能不能带你一起打游戏，10 月 22 日我们第一次一起组队开黑，10 月 24 日凌晨我们在 YY 连麦守着 S16 瑞士轮，10 月 27 日一起转战无畏契约。",
      "再到 11 月 7 日第一次真正见到你，11 月 14 日凌晨线下一起看 S 赛决赛、牵起你的手，11 月 19 日第一次在线上一起听歌，11 月 21 日挽着手臂、倚靠在一起睡觉和打游戏。短短一个多月，已经攒下了好多让我嘴角上扬的画面。",
      "这座小岛现在只是第一版，后面还可以放进更多球球、福福和我们的合照。以后的日子，一起打更多局游戏，看更多场比赛，也一起把好多普通日子过成纪念日吧。"
    ],
    sign: "小观",
    date: "2026-11-26"
  },

  // 双人小屋：房间里的 5 个可互动小物件
  cabinItems: [
    {
      id: "pc",
      icon: "💻",
      title: "双排电脑桌",
      subtitle: "LOL · 无畏契约 · YY 1460988521",
      content: "电脑上贴着一张便签：\n「10.22 第一次一起打游戏；10.24 凌晨连麦看 S16；10.27 首战打瓦。下一次开黑随时叫我，位置永远留给你。」"
    },
    {
      id: "cat_tree",
      icon: "🐾",
      title: "球球 & 福福的猫爬架",
      subtitle: "黑白礼服球球 · 银灰虎斑福福",
      content: "猫爬架顶层已经挂好两位主子的专属相框啦！左边是穿着白围兜、金眼亮晶晶的球球，右边是爱钻洗衣机又爱晒窗台的银灰虎斑福福。",
      photos: [
        { name: "球球", src: "assets/cats/qiuqiu_01.jpg" },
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
      subtitle: "11.07 三连拍 · 11.14 牵手 & S16 夺冠",
      content: "取景框里已经洗出来我们最珍贵的几张胶片啦：\n① 11 月 7 日第一次见面三连拍\n② 11 月 14 日第一次牵手 & 线下看 S16 决赛夺冠\n③ 11 月 19 日第一次一起线上听歌\n④ 11 月 21 日挽手臂、倚靠着睡觉打游戏",
      photos: [
        { name: "11.07 双人三连拍", src: "assets/photos/couple_01_1107_photobooth.jpg" },
        { name: "11.14 第一次牵手", src: "assets/photos/couple_02_1114_hand_in_hand.jpg" },
        { name: "S16 决赛夺冠时刻", src: "assets/photos/couple_03_s16_champions_1.jpg" },
        { name: "S16 捧杯瞬间", src: "assets/photos/couple_04_s16_champions_2.jpg" }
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
    "11.21 靠在一起睡觉和打游戏，是我最近觉得最放松的时刻。",
    "球球和福福已经盖章认证：这里就是你们的秘密基地！"
  ]
};
