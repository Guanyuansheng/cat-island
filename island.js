(() => {
  const DATA = window.ISLAND_DATA;
  const STORAGE_KEY = "roby_pixel_island_state_v1";

  // 持久状态（已发现心意、星愿点亮、自定义照片/猫照、模式等）
  const loadState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      visited: [],
      litStars: [],
      customPhotos: [],
      catPhotos: {},
      picnicSelected: ["milk_tea", "fish"],
      lampOn: true,
      candlesLit: true
    };
  };

  const state = loadState();
  const saveState = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  };

  // ===== 地图坐标系统（虚拟像素画布 860 x 540，居中缩放适配全屏） =====
  const WORLD_W = 860;
  const WORLD_H = 540;
  const TILE = 16;

  // 7 大核心心意景点 + 2 个趣味互动点（共 9 处可点招牌）
  const SPOTS = [
    {
      id: "photo_studio",
      name: "回忆照相馆",
      core: true,
      x: 205, y: 158,
      signX: 205, signY: 96,
      walkX: 205, walkY: 208,
      type: "photo"
    },
    {
      id: "cabin",
      name: "双人小屋",
      core: true,
      x: 375, y: 152,
      signX: 375, signY: 88,
      walkX: 375, walkY: 206,
      type: "cabin"
    },
    {
      id: "lighthouse",
      name: "悄悄话灯塔",
      core: true,
      x: 560, y: 158,
      signX: 560, signY: 92,
      walkX: 558, walkY: 212,
      type: "letter"
    },
    {
      id: "picnic",
      name: "一起野餐",
      core: true,
      x: 215, y: 315,
      signX: 215, signY: 256,
      walkX: 255, walkY: 315,
      type: "picnic"
    },
    {
      id: "quiz_stall",
      name: "默契小摊",
      core: true,
      x: 472, y: 255,
      signX: 472, signY: 196,
      walkX: 472, walkY: 298,
      type: "quiz"
    },
    {
      id: "dock",
      name: "时光码头",
      core: true,
      x: 280, y: 446,
      signX: 268, signY: 382,
      walkX: 280, walkY: 422,
      type: "dock"
    },
    {
      id: "observatory",
      name: "星愿观景台",
      core: true,
      x: 665, y: 368,
      signX: 665, signY: 302,
      walkX: 615, walkY: 368,
      type: "stars"
    },
    {
      id: "garden",
      name: "心愿花园",
      core: false,
      x: 540, y: 372,
      signX: 540, signY: 316,
      walkX: 540, walkY: 405,
      type: "garden"
    },
    {
      id: "campfire",
      name: "围炉说说话",
      core: false,
      x: 410, y: 442,
      signX: 410, signY: 392,
      walkX: 410, walkY: 424,
      type: "campfire"
    }
  ];

  // 岛屿可行走区域边界（近似矩形 + 沙岸）
  const ISLAND_BOUNDS = { minX: 148, maxX: 722, minY: 120, maxY: 448 };

  // 双人角色状态
  const couplePos = {
    x: 375,
    y: 214,
    targetX: 375,
    targetY: 214,
    facing: 1,
    stepPhase: 0,
    pendingSpot: null
  };

  // 两只小猫（球球 & 福福）状态：在岛上悠闲散步，并会靠近你们
  const cats = [
    {
      ...DATA.couple.cats[0],
      x: 365, y: 258,
      tx: 365, ty: 258,
      homeX: 356, homeY: 268,
      facing: 1,
      waitTimer: 80,
      bubble: "",
      bubbleTimer: 0
    },
    {
      ...DATA.couple.cats[1],
      x: 415, y: 222,
      tx: 415, ty: 222,
      homeX: 425, homeY: 230,
      facing: -1,
      waitTimer: 120,
      bubble: "",
      bubbleTimer: 0
    }
  ];

  // 环境粒子（萤火虫、爱心、樱花瓣、烟花）
  const particles = [];
  let isNight = false;
  let zoomLevel = 1;
  let frame = 0;
  let hoveredHit = null;

  // 画布变换参数（用于屏幕坐标 <-> 世界坐标，支持 2x/3x Retina 高分屏）
  const view = { scale: 1, offsetX: 0, offsetY: 0, dpr: 1, cssW: 0, cssH: 0 };

  const canvas = document.getElementById("island-canvas");
  const ctx = canvas.getContext("2d");

  // ===== 初始化 HUD 与日期天数 =====
  function initHUD() {
    document.getElementById("name-left").textContent = DATA.couple.leftName;
    document.getElementById("name-right").textContent = DATA.couple.rightName;
    document.getElementById("splash-desc").textContent = DATA.couple.splashDesc;

    const start = new Date(DATA.couple.startDate + "T00:00:00");
    const today = new Date();
    const diffDays = Math.max(1, Math.floor((today - start) / 86400000) + 1);
    const fmt = (d) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

    document.getElementById("date-range").textContent = `${DATA.couple.startDate} — ${fmt(today)}`;
    document.getElementById("days-number").textContent = diffDays;
    updateProgress();
    renderDrawer();
  }

  function updateProgress() {
    const coreIds = SPOTS.filter((s) => s.core).map((s) => s.id);
    const done = coreIds.filter((id) => state.visited.includes(id)).length;
    document.getElementById("heart-progress").textContent = `${done} / ${coreIds.length} 处心意`;
  }

  function markVisited(spotId) {
    if (!state.visited.includes(spotId)) {
      state.visited.push(spotId);
      saveState();
      updateProgress();
      renderDrawer();
    }
  }

  // ===== 漂浮提示 =====
  let toastTimer = null;
  function showToast(text, duration = 2600) {
    const el = document.getElementById("toast-bubble");
    el.textContent = text;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), duration);
  }

  // ===== 导览抽屉 =====
  function renderDrawer() {
    const list = document.getElementById("drawer-list");
    list.innerHTML = "";
    SPOTS.forEach((s) => {
      const visited = state.visited.includes(s.id);
      const item = document.createElement("div");
      item.className = "drawer-item" + (visited ? " visited" : "");
      item.innerHTML = `<span>${s.name}</span><span class="badge">${visited ? "♥ 已发现" : "！去看看"}</span>`;
      item.onclick = () => {
        document.getElementById("menu-drawer").classList.add("hidden");
        walkToSpot(s);
      };
      list.appendChild(item);
    });
  }

  // ===== 像素绘图辅助 =====
  function px(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  // 像素树（松树 / 樱花树 / 椰子树）
  function drawPineTree(x, y) {
    const dark = isNight ? "#1f4236" : "#3a6e4c";
    const mid = isNight ? "#2a5646" : "#4d8a59";
    const hi = isNight ? "#396e5a" : "#68a66a";
    px(x - 3, y - 6, 6, 10, "#5e412c");
    px(x - 14, y - 14, 28, 10, dark);
    px(x - 11, y - 22, 22, 10, mid);
    px(x - 7, y - 30, 14, 9, hi);
    px(x - 3, y - 34, 6, 5, hi);
  }

  function drawSakuraTree(x, y) {
    const c1 = isNight ? "#8a5a74" : "#d98ca8";
    const c2 = isNight ? "#ad7593" : "#f2b2c8";
    const c3 = isNight ? "#c896b0" : "#ffd3e2";
    px(x - 3, y - 8, 6, 12, "#634634");
    px(x - 14, y - 24, 28, 16, c1);
    px(x - 12, y - 28, 24, 14, c2);
    px(x - 6, y - 30, 12, 6, c3);
    px(x - 10, y - 14, 4, 3, c3);
    px(x + 6, y - 18, 4, 3, c3);
  }

  function drawPalmTree(x, y) {
    px(x - 2, y - 24, 4, 26, "#7a5838");
    px(x - 3, y - 16, 4, 8, "#6a4b2e");
    const leaf = isNight ? "#336148" : "#5e9756";
    px(x - 18, y - 28, 16, 4, leaf);
    px(x + 2, y - 28, 16, 4, leaf);
    px(x - 14, y - 33, 12, 4, leaf);
    px(x + 2, y - 33, 12, 4, leaf);
    px(x - 12, y - 23, 6, 5, leaf);
    px(x + 6, y - 23, 6, 5, leaf);
  }

  // ===== 绘制像素建筑 =====
  function drawPhotoStudio(x, y) {
    // 回忆照相馆（酒红屋顶 + 暖黄窗户 + 相机小牌）
    px(x - 42, y - 24, 84, 42, isNight ? "#9d907a" : "#ded2b6");
    px(x - 46, y - 36, 92, 14, isNight ? "#6a3a3d" : "#a85250");
    px(x - 38, y - 42, 76, 8, isNight ? "#7d4649" : "#bf6360");
    // 门与窗
    px(x - 30, y - 10, 18, 18, "#473c32");
    px(x - 28, y - 8, 14, 14, isNight ? "#ffd980" : "#f7e8b2");
    px(x - 22, y - 8, 2, 14, "#473c32");
    px(x - 28, y - 2, 14, 2, "#473c32");
    px(x + 8, y - 8, 18, 26, "#344643");
    px(x + 21, y + 4, 3, 3, "#e8c474");
    // 屋顶相机徽标
    px(x - 8, y - 35, 16, 10, "#fff4d6");
    px(x - 4, y - 33, 8, 6, "#3b4744");
    px(x - 1, y - 31, 2, 2, "#f3d88e");
  }

  function drawCabin(x, y) {
    // 双人小屋（蓝灰屋顶 + 烟囱 + 双窗 + 猫爪门牌）
    px(x + 24, y - 50, 10, 18, "#7e6858");
    // 屋顶
    px(x - 44, y - 34, 88, 14, isNight ? "#4b6274" : "#6f93a8");
    px(x - 36, y - 42, 72, 10, isNight ? "#5d788c" : "#88aec2");
    px(x - 26, y - 48, 52, 8, isNight ? "#6e8b9e" : "#9ec2d4");
    // 墙体
    px(x - 38, y - 20, 76, 38, isNight ? "#ada48e" : "#efe6cd");
    // 窗 & 门
    px(x - 28, y - 10, 16, 14, "#3b352e");
    px(x - 26, y - 8, 12, 10, isNight ? "#ffe187" : "#f6e7ae");
    px(x + 12, y - 10, 16, 14, "#3b352e");
    px(x + 14, y - 8, 12, 10, isNight ? "#ffe187" : "#f6e7ae");
    px(x - 8, y - 6, 16, 24, "#4b5a52");
    px(x - 2, y - 15, 4, 4, "#e28c7d"); // 门上小心心
  }

  function drawLighthouse(x, y) {
    // 悄悄话灯塔（红白条纹 + 顶部发光）
    px(x - 16, y - 12, 32, 30, "#d7ceb5");
    px(x - 12, y - 34, 24, 24, "#f4ebd4");
    px(x - 12, y - 24, 24, 7, isNight ? "#7d3d3c" : "#c05b56");
    px(x - 12, y - 38, 24, 6, isNight ? "#7d3d3c" : "#c05b56");
    px(x - 8, y - 48, 16, 10, isNight ? "#ffea94" : "#f6e6b4");
    px(x - 10, y - 54, 20, 6, "#556862");
    // 星夜灯塔旋转光束
    if (isNight) {
      ctx.save();
      ctx.fillStyle = "rgba(255, 236, 160, 0.16)";
      ctx.beginPath();
      const angle = Math.sin(frame * 0.025) * 0.6;
      ctx.moveTo(x, y - 44);
      ctx.lineTo(x + Math.cos(angle) * 140, y - 44 + Math.sin(angle) * 60 - 25);
      ctx.lineTo(x + Math.cos(angle) * 140, y - 44 + Math.sin(angle) * 60 + 25);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  function drawQuizStall(x, y) {
    // 默契小摊（红白雨棚 + 吧台）
    px(x - 36, y - 14, 72, 28, "#475951");
    px(x - 32, y - 6, 64, 14, isNight ? "#2f3d38" : "#3a4c45");
    // 彩色条纹棚子
    for (let i = 0; i < 6; i++) {
      px(x - 38 + i * 13, y - 26, 13, 12, i % 2 === 0 ? "#c8685a" : "#f6eed8");
    }
    // 吧台小点心
    px(x - 12, y - 2, 6, 6, "#f7d683");
    px(x, y - 2, 6, 6, "#f2a4b0");
    px(x + 12, y - 2, 6, 6, "#b8e0b2");
  }

  function drawPicnic(x, y) {
    // 一起野餐（红白格野餐垫 + 野餐篮）
    px(x - 26, y - 16, 52, 34, "#f7eedb");
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 6; c++) {
        if ((r + c) % 2 === 0) {
          px(x - 24 + c * 8, y - 14 + r * 8, 8, 8, "#e6a79e");
        }
      }
    }
    // 篮子 & 奶茶
    px(x - 14, y - 8, 14, 10, "#9c6f46");
    px(x - 12, y - 12, 10, 4, "#7a5330");
    px(x + 6, y - 6, 6, 8, "#f0c97e");
    px(x + 14, y + 2, 7, 5, "#df6f64");
  }

  function drawDock(x, y) {
    // 时光码头（木栈桥 + 小木船）
    px(x - 24, y - 6, 48, 34, "#8a684a");
    for (let i = 0; i < 6; i++) {
      px(x - 24, y - 4 + i * 6, 48, 2, "#6a4d34");
    }
    px(x - 24, y - 8, 5, 38, "#5c422c");
    px(x + 19, y - 8, 5, 38, "#5c422c");
    // 停靠的小船（轻微随波浪上下）
    const bob = Math.sin(frame * 0.05) * 2;
    px(x - 14, y + 32 + bob, 28, 12, "#b58d63");
    px(x - 10, y + 44 + bob, 20, 6, "#8c6742");
    px(x - 4, y + 35 + bob, 8, 6, "#f4e6c1");
  }

  function drawObservatory(x, y) {
    // 星愿观景台（木质平台 + 望远镜）
    px(x - 48, y - 12, 96, 36, "#7e5e44");
    for (let i = 0; i < 5; i++) {
      px(x - 48, y - 8 + i * 7, 96, 2, "#614732");
    }
    // 栏杆
    px(x - 48, y - 18, 96, 4, "#a88463");
    for (let i = 0; i <= 6; i++) {
      px(x - 46 + i * 15, y - 18, 3, 14, "#5c422c");
    }
    // 望远镜
    px(x - 4, y - 20, 4, 16, "#464d56");
    px(x - 10, y - 8, 16, 3, "#464d56");
    ctx.save();
    ctx.translate(x, y - 22);
    ctx.rotate(-0.45);
    px(-10, -4, 24, 8, "#d5dce3");
    px(10, -5, 6, 10, "#97a6b3");
    ctx.restore();
  }

  function drawGarden(x, y) {
    // 心愿花园（纪念蛋糕台 + 蜡烛）
    px(x - 28, y - 10, 56, 26, "#cfc6ad");
    px(x - 20, y - 16, 40, 14, "#f7edd5");
    px(x - 14, y - 22, 28, 8, "#f0a9a8");
    // 3 根小蜡烛
    [-8, 0, 8].forEach((dx) => {
      px(x + dx - 1, y - 30, 3, 8, "#fff7df");
      if (state.candlesLit) {
        const flicker = Math.sin(frame * 0.25 + dx) > 0 ? 1 : 0;
        px(x + dx - 1, y - 35 - flicker, 3, 4, "#ffcf5c");
      }
    });
  }

  function drawCampfire(x, y) {
    // 围炉说说话（石圈 + 篝火）
    px(x - 16, y - 6, 32, 16, "#7b7a72");
    px(x - 12, y - 4, 24, 12, "#4a382b");
    const f = Math.sin(frame * 0.22) * 2;
    px(x - 7, y - 8, 14, 10, "#e36c3e");
    px(x - 4, y - 13 + f, 8, 9, "#f7b94c");
    px(x - 2, y - 10, 4, 4, "#fff2a6");
    if (isNight) {
      ctx.fillStyle = "rgba(255, 178, 84, 0.18)";
      ctx.beginPath();
      ctx.arc(x, y, 42 + f, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawPond(x, y) {
    // 小岛中央池塘
    px(x - 36, y - 14, 72, 28, isNight ? "#244d63" : "#4f92a6");
    px(x - 30, y - 18, 60, 36, isNight ? "#244d63" : "#4f92a6");
    px(x - 24, y - 12, 48, 22, isNight ? "#2f647d" : "#67adc2");
    // 荷叶 & 涟漪
    px(x - 18, y - 6, 10, 6, "#558c52");
    px(x + 12, y + 4, 10, 6, "#558c52");
    const wave = Math.floor((frame / 20) % 2) * 4;
    px(x - 4 + wave, y - 2, 10, 2, "rgba(255,255,255,0.45)");
  }

  // ===== 绘制双人牵手像素小人（晨升 & Roro） =====
  function drawCouple(x, y) {
    const moving = Math.hypot(couplePos.targetX - x, couplePos.targetY - y) > 2;
    const bounce = moving ? Math.abs(Math.sin(couplePos.stepPhase)) * 3 : 0;

    // 脚下阴影
    ctx.fillStyle = "rgba(20, 35, 30, 0.28)";
    ctx.fillRect(Math.round(x - 18), Math.round(y + 10), 36, 5);

    // 头顶铭牌
    ctx.fillStyle = "rgba(32, 45, 42, 0.82)";
    ctx.fillRect(Math.round(x - 36), Math.round(y - 36 - bounce), 72, 14);
    ctx.fillStyle = "#f7f0d4";
    ctx.font = 'bold 10px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(`${DATA.couple.leftName} ♥ ${DATA.couple.rightName}`, Math.round(x), Math.round(y - 26 - bounce));

    // 左边：晨升
    const lx = x - 11;
    const ly = y - bounce;
    px(lx - 6, ly - 18, 12, 5, "#2f2520"); // 头发
    px(lx - 5, ly - 13, 10, 9, "#f9d6b8"); // 脸
    px(lx - 3, ly - 10, 2, 2, "#241d1a");  // 眼
    px(lx + 1, ly - 10, 2, 2, "#241d1a");
    px(lx - 6, ly - 4, 12, 10, "#4f7fa6"); // 蓝色上衣
    px(lx - 5, ly + 6, 4, 5, "#344454");   // 腿
    px(lx + 1, ly + 6, 4, 5, "#344454");

    // 右边：Roro
    const rx = x + 11;
    const ry = y - bounce;
    px(rx - 7, ry - 18, 14, 7, "#4d332a"); // 长发
    px(rx - 7, ry - 12, 2, 10, "#4d332a");
    px(rx + 5, ry - 12, 2, 10, "#4d332a");
    px(rx - 5, ry - 13, 10, 9, "#fde0c9"); // 脸
    px(rx - 3, ry - 10, 2, 2, "#241d1a");
    px(rx + 1, ry - 10, 2, 2, "#241d1a");
    px(rx - 6, ry - 4, 12, 10, "#d97a76"); // 暖粉裙装
    px(rx - 5, ry + 6, 4, 5, "#5c4742");
    px(rx + 1, ry + 6, 4, 5, "#5c4742");

    // 牵着的手 + 小爱心
    px(x - 5, ly + 1, 10, 3, "#f9d6b8");
    if (Math.floor(frame / 30) % 2 === 0) {
      px(x - 1, ly - 21, 3, 3, "#ff8b8b");
    }
  }

  // ===== 绘制像素猫猫（球球：黑白长毛礼服猫 / 福福：银灰美短虎斑） =====
  function drawCat(cat) {
    const x = cat.x;
    const y = cat.y;
    const bob = Math.abs(Math.sin(frame * 0.1 + (cat.id === "qiuqiu" ? 0 : 2))) * 1.5;
    const tailWag = Math.sin(frame * 0.14 + (cat.id === "qiuqiu" ? 0 : 1.5)) * 2;
    const tailX = x + (cat.facing > 0 ? -11 : 8);

    // 阴影
    ctx.fillStyle = "rgba(20, 35, 30, 0.28)";
    ctx.fillRect(Math.round(x - 10), Math.round(y + 7), 20, 4);

    if (cat.coat === "tuxedo") {
      // 球球：黑白长毛礼服猫（蓬松黑毛 + 大片白围兜 + 白色口鼻 + 粉鼻 + 金色大眼睛）
      px(tailX, y - 3 + tailWag, 5, 9, "#1c1c21");
      px(tailX + 1, y - 1 + tailWag, 2, 3, "#36363f");
      // 蓬松身体
      px(x - 8, y - 3 - bob, 16, 9, "#1f1f24");
      // 白色大胸口围兜
      px(x - 4, y - 2 - bob, 8, 6, "#f7f5f0");
      px(x - 3, y + 4 - bob, 6, 2, "#ece9e2");
      // 头 & 猫耳（蓬松长毛轮廓）
      px(x - 7, y - 12 - bob, 14, 10, "#1f1f24");
      px(x - 7, y - 15 - bob, 4, 4, "#1a1a1f");
      px(x + 3, y - 15 - bob, 4, 4, "#1a1a1f");
      px(x - 6, y - 14 - bob, 2, 2, "#4a3b3c");
      px(x + 4, y - 14 - bob, 2, 2, "#4a3b3c");
      // 金色大眼睛 + 瞳孔
      px(x - 4, y - 9 - bob, 3, 3, "#f2b22c");
      px(x + 2, y - 9 - bob, 3, 3, "#f2b22c");
      px(x - 3, y - 8 - bob, 1, 2, "#141212");
      px(x + 3, y - 8 - bob, 1, 2, "#141212");
      // 白色口鼻两侧 + 粉鼻头
      px(x - 3, y - 5 - bob, 7, 3, "#f9f8f4");
      px(x, y - 6 - bob, 2, 1, "#f29aa8");
      // 小爪子（带小白袜）
      px(x - 6, y + 5, 3, 3, "#1f1f24");
      px(x + 3, y + 5, 3, 3, "#1f1f24");
      px(x - 6, y + 7, 3, 1, "#f5f3ee");
      px(x + 3, y + 7, 3, 1, "#f5f3ee");
    } else if (cat.coat === "silver_tabby") {
      // 福福：美短银灰虎斑（银灰底 + 黑色经典条纹 + 环纹尾 + 黄绿大眼 + 砖粉鼻）
      px(tailX, y - 2 + tailWag, 4, 8, "#aeb3b8");
      px(tailX, y - 1 + tailWag, 4, 2, "#35383d");
      px(tailX, y + 3 + tailWag, 4, 2, "#35383d");
      // 身体 + 虎斑条纹
      px(x - 7, y - 3 - bob, 14, 9, "#c9cdd1");
      px(x - 6, y - 2 - bob, 3, 6, "#3b3f45");
      px(x - 1, y - 2 - bob, 3, 5, "#3b3f45");
      px(x + 4, y - 2 - bob, 2, 6, "#3b3f45");
      // 浅色小肚子
      px(x - 3, y + 3 - bob, 6, 3, "#eceae4");
      // 头 & 猫耳 & 额头 M 纹
      px(x - 6, y - 11 - bob, 12, 9, "#cfd3d6");
      px(x - 6, y - 14 - bob, 4, 4, "#9ca1a8");
      px(x + 2, y - 14 - bob, 4, 4, "#9ca1a8");
      px(x - 5, y - 13 - bob, 2, 2, "#3b3f45");
      px(x + 3, y - 13 - bob, 2, 2, "#3b3f45");
      // 额头虎斑条纹
      px(x - 3, y - 11 - bob, 1, 3, "#3b3f45");
      px(x, y - 11 - bob, 1, 3, "#3b3f45");
      px(x + 2, y - 11 - bob, 1, 3, "#3b3f45");
      // 黄绿大眼睛 + 瞳孔
      px(x - 4, y - 8 - bob, 3, 2, "#b5cf57");
      px(x + 2, y - 8 - bob, 3, 2, "#b5cf57");
      px(x - 3, y - 8 - bob, 1, 2, "#1c1f1a");
      px(x + 3, y - 8 - bob, 1, 2, "#1c1f1a");
      // 浅色口鼻 & 暖粉鼻头
      px(x - 2, y - 5 - bob, 5, 2, "#ecebe6");
      px(x, y - 6 - bob, 2, 1, "#d98873");
      // 小脚（带灰条纹）
      px(x - 5, y + 5, 3, 3, "#cfd3d6");
      px(x + 2, y + 5, 3, 3, "#cfd3d6");
      px(x - 5, y + 6, 3, 1, "#4e5359");
      px(x + 2, y + 6, 3, 1, "#4e5359");
    } else {
      const bodyCol = "#e89a4d";
      const earCol = "#cf7c32";
      const patchCol = "#fff4e2";
      px(tailX, y - 2 + tailWag, 4, 8, earCol);
      px(x - 7, y - 3 - bob, 14, 9, bodyCol);
      px(x - 3, y - 1 - bob, 6, 5, patchCol);
      px(x - 6, y - 11 - bob, 12, 9, bodyCol);
      px(x - 6, y - 14 - bob, 4, 4, earCol);
      px(x + 2, y - 14 - bob, 4, 4, earCol);
      px(x - 3, y - 8 - bob, 2, 2, "#241d1a");
      px(x + 2, y - 8 - bob, 2, 2, "#241d1a");
      px(x, y - 6 - bob, 2, 1, "#e88a96");
      px(x - 5, y + 5, 3, 3, bodyCol);
      px(x + 2, y + 5, 3, 3, bodyCol);
    }

    // 猫猫名字小牌（像参考图里的“年糕”标签）
    ctx.fillStyle = "rgba(42, 61, 52, 0.88)";
    ctx.fillRect(Math.round(x - 17), Math.round(y + 11), 34, 14);
    ctx.fillStyle = "#f7f0d4";
    ctx.font = 'bold 10px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(cat.name, Math.round(x), Math.round(y + 21));

    // 猫猫头顶气泡
    if (cat.bubbleTimer > 0 && cat.bubble) {
      ctx.font = '10px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
      const tw = Math.min(200, ctx.measureText(cat.bubble).width + 16);
      px(x - tw / 2, y - 34, tw, 17, "#fff9e5");
      ctx.strokeStyle = "#3e5446";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(Math.round(x - tw / 2), Math.round(y - 34), Math.round(tw), 17);
      ctx.fillStyle = "#3c342a";
      ctx.fillText(cat.bubble.slice(0, 18), Math.round(x), Math.round(y - 22));
    }
  }

  // ===== 绘制复古招牌 + 叹号/红心状态 =====
  function drawSignboard(spot) {
    const x = spot.signX;
    const y = spot.signY;
    const visited = state.visited.includes(spot.id);
    const isHover = hoveredHit && hoveredHit.kind === "spot" && hoveredHit.item.id === spot.id;
    const lift = isHover ? -2 : 0;

    // 招牌主体
    const w = Math.max(74, spot.name.length * 13 + 18);
    const h = 24;
    px(x - w / 2, y - h / 2 + lift, w, h, isHover ? "#fff7da" : "#f4e9c7");
    ctx.strokeStyle = isHover ? "#264638" : "#5e5745";
    ctx.lineWidth = 2;
    ctx.strokeRect(Math.round(x - w / 2), Math.round(y - h / 2 + lift), Math.round(w), h);

    // 招牌文字
    ctx.fillStyle = "#3b3226";
    ctx.font = 'bold 11px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(spot.name, Math.round(x), Math.round(y + 4 + lift));

    // 上方小方标（未探索是 !，已探索是 ♥）
    const bx = x;
    const by = y - 22 + lift + Math.sin(frame * 0.08 + x) * 1.5;
    px(bx - 8, by - 8, 16, 15, "#f7eed2");
    ctx.strokeStyle = "#5e5745";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(Math.round(bx - 8), Math.round(by - 8), 16, 15);
    ctx.fillStyle = visited ? "#c95b4e" : "#5b513f";
    ctx.font = "bold 11px sans-serif";
    ctx.fillText(visited ? "♥" : "!", Math.round(bx), Math.round(by + 3));
  }

  // ===== 绘制整个像素小岛 =====
  function drawWorld() {
    // 按物理像素 DPR 渲染，确保手机 Retina 2x/3x 屏下文字与像素块都锐利清晰
    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;

    // 1. 海洋背景
    ctx.fillStyle = isNight ? "#1c3448" : "#3f7e8d";
    ctx.fillRect(0, 0, view.cssW, view.cssH);

    ctx.save();
    ctx.translate(view.offsetX, view.offsetY);
    ctx.scale(view.scale, view.scale);

    // 2. 海面像素波纹
    ctx.fillStyle = isNight ? "rgba(180, 210, 235, 0.25)" : "rgba(230, 248, 250, 0.45)";
    for (let i = 0; i < 34; i++) {
      const wx = ((i * 97 + frame * 0.25) % (WORLD_W + 80)) - 40;
      const wy = (i * 53) % WORLD_H;
      const len = 10 + (i % 3) * 8;
      px(wx, wy, len, 2, ctx.fillStyle);
    }

    // 3. 岛屿海岸阴影 & 阶梯像素轮廓
    const oceanCol = isNight ? "#1c3448" : "#3f7e8d";
    px(114, 102, 636, 368, isNight ? "#162938" : "#2e5e6a");
    px(120, 96, 622, 366, isNight ? "#6e736c" : "#8d8f82");

    // 4. 沙滩层 + 像素缺角，做出自然小岛海岸线
    px(126, 102, 610, 354, isNight ? "#9f9478" : "#e3d4a8");
    // 四角阶梯海水缺口
    px(114, 96, 34, 46, oceanCol);
    px(114, 424, 34, 48, oceanCol);
    px(716, 96, 38, 62, oceanCol);
    px(720, 412, 34, 60, oceanCol);
    px(658, 96, 64, 24, oceanCol);

    // 5. 绿草地主体
    px(142, 114, 578, 326, isNight ? "#4f7058" : "#89b879");
    px(142, 114, 16, 28, isNight ? "#9f9478" : "#e3d4a8");
    px(660, 114, 60, 24, isNight ? "#9f9478" : "#e3d4a8");
    // 草地深浅格子 + 小野花点缀
    const grassAlt = isNight ? "#45634e" : "#7cab6d";
    for (let gx = 152; gx < 704; gx += 32) {
      for (let gy = 124; gy < 424; gy += 32) {
        if (((gx + gy) / 32) % 2 === 0) {
          px(gx, gy, 14, 14, grassAlt);
        }
      }
    }
    const flowers = [
      [172, 198, "#ffd97d"], [312, 242, "#f8b4c8"], [448, 326, "#fff3b0"],
      [512, 186, "#f8b4c8"], [612, 324, "#ffd97d"], [238, 396, "#fff3b0"],
      [486, 418, "#f8b4c8"], [686, 266, "#fff3b0"]
    ];
    flowers.forEach(([fx, fy, col]) => {
      px(fx, fy, 4, 4, col);
      px(fx + 1, fy + 4, 2, 3, "#4d8a59");
    });

    // 6. 暖色石子小路（连通所有景点）
    const pathCol = isNight ? "#8a8068" : "#d5c59a";
    px(195, 206, 445, 22, pathCol); // 主横路
    px(268, 206, 24, 232, pathCol); // 左纵路通往时光码头
    px(395, 206, 24, 224, pathCol); // 中纵路通往篝火
    px(526, 206, 24, 182, pathCol); // 右纵路通往心愿花园
    px(405, 358, 230, 20, pathCol); // 下横路通往观景台

    // 7. 中央池塘 & 长椅
    drawPond(344, 294);
    px(390, 314, 34, 8, "#8c6543");
    px(392, 322, 4, 5, "#5c422c");
    px(418, 322, 4, 5, "#5c422c");

    // 8. 建筑与场景
    drawPhotoStudio(205, 158);
    drawCabin(375, 152);
    drawLighthouse(560, 158);
    drawQuizStall(472, 255);
    drawPicnic(215, 315);
    drawDock(280, 446);
    drawGarden(540, 372);
    drawObservatory(665, 368);
    drawCampfire(410, 442);

    // 9. 树木装饰（松树、樱花树、椰子树）
    drawPineTree(160, 238);
    drawPineTree(295, 154);
    drawPineTree(462, 145);
    drawPineTree(592, 275);
    drawPineTree(182, 418);
    drawSakuraTree(494, 128);
    drawSakuraTree(620, 165);
    drawSakuraTree(194, 366);
    drawSakuraTree(342, 434);
    drawSakuraTree(466, 446);
    drawPalmTree(644, 265);
    drawPalmTree(718, 212);

    // 10. 按 Y 轴顺序画双人小人与两只猫猫（遮挡自然）
    const actors = [
      { y: couplePos.y, draw: () => drawCouple(couplePos.x, couplePos.y) },
      ...cats.map((c) => ({ y: c.y, draw: () => drawCat(c) }))
    ].sort((a, b) => a.y - b.y);
    actors.forEach((a) => a.draw());

    // 11. 绘制所有景点招牌
    SPOTS.forEach(drawSignboard);

    // 12. 氛围粒子（星夜萤火虫 / 晴日花瓣 / 互动爱心）
    drawParticles();

    ctx.restore();
  }

  function drawParticles() {
    if (isNight && particles.length < 28 && Math.random() < 0.12) {
      particles.push({
        kind: "firefly",
        x: 150 + Math.random() * 560,
        y: 120 + Math.random() * 310,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        life: 160
      });
    } else if (!isNight && particles.length < 14 && Math.random() < 0.05) {
      particles.push({
        kind: "petal",
        x: 160 + Math.random() * 540,
        y: 110,
        vx: -0.25 + Math.random() * 0.5,
        vy: 0.45 + Math.random() * 0.3,
        life: 240
      });
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      if (p.kind === "firefly") {
        const a = Math.sin((p.life / 160) * Math.PI);
        ctx.fillStyle = `rgba(255, 238, 150, ${a.toFixed(2)})`;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), 3, 3);
      } else if (p.kind === "petal") {
        ctx.fillStyle = "rgba(255, 200, 218, 0.85)";
        ctx.fillRect(Math.round(p.x), Math.round(p.y), 3, 2);
      } else if (p.kind === "heart") {
        ctx.fillStyle = "#ff8a80";
        ctx.font = "12px sans-serif";
        ctx.fillText("♥", Math.round(p.x), Math.round(p.y));
      }
    }
  }

  function spawnHearts(x, y, count = 5) {
    for (let i = 0; i < count; i++) {
      particles.push({
        kind: "heart",
        x: x + (Math.random() - 0.5) * 26,
        y: y - 10 + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -0.7 - Math.random() * 0.5,
        life: 55
      });
    }
  }

  // ===== 角色 & 猫猫移动逻辑 =====
  function updateEntities() {
    // 双人牵手移动
    const dx = couplePos.targetX - couplePos.x;
    const dy = couplePos.targetY - couplePos.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 2.2) {
      const speed = 2.6;
      couplePos.x += (dx / dist) * speed;
      couplePos.y += (dy / dist) * speed;
      couplePos.stepPhase += 0.25;
      if (Math.abs(dx) > 0.5) couplePos.facing = dx > 0 ? 1 : -1;
    } else if (couplePos.pendingSpot) {
      const spot = couplePos.pendingSpot;
      couplePos.pendingSpot = null;
      openSpotModal(spot);
    }

    // 两只猫猫悠闲散步
    cats.forEach((cat) => {
      if (cat.bubbleTimer > 0) cat.bubbleTimer--;
      const cdx = cat.tx - cat.x;
      const cdy = cat.ty - cat.y;
      const cdist = Math.hypot(cdx, cdy);
      if (cdist > 1.5) {
        const sp = 0.85;
        cat.x += (cdx / cdist) * sp;
        cat.y += (cdy / cdist) * sp;
        if (Math.abs(cdx) > 0.2) cat.facing = cdx > 0 ? 1 : -1;
      } else {
        cat.waitTimer--;
        if (cat.waitTimer <= 0) {
          cat.waitTimer = 110 + Math.floor(Math.random() * 140);
          // 50% 概率靠近晨升&Roro，50% 在领地附近溜达
          if (Math.random() < 0.45) {
            cat.tx = clamp(couplePos.x + (Math.random() - 0.5) * 70, ISLAND_BOUNDS.minX + 20, ISLAND_BOUNDS.maxX - 20);
            cat.ty = clamp(couplePos.y + (Math.random() - 0.5) * 55, ISLAND_BOUNDS.minY + 20, ISLAND_BOUNDS.maxY - 20);
          } else {
            cat.tx = clamp(cat.homeX + (Math.random() - 0.5) * 90, ISLAND_BOUNDS.minX + 20, ISLAND_BOUNDS.maxX - 20);
            cat.ty = clamp(cat.homeY + (Math.random() - 0.5) * 70, ISLAND_BOUNDS.minY + 20, ISLAND_BOUNDS.maxY - 20);
          }
        }
      }
    });
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  // ===== 坐标换算、单指拖拽浏览与点击命中检测 =====
  let panX = 0;
  let panY = 0;
  let isDragging = false;
  let dragMoved = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragOriginPanX = 0;
  let dragOriginPanY = 0;

  function clampPan() {
    const scaledW = WORLD_W * view.scale;
    const scaledH = WORLD_H * view.scale;
    const maxPanX = Math.max(0, (scaledW - view.cssW) / 2 + 40);
    const maxPanY = Math.max(0, (scaledH - view.cssH) / 2 + 40);
    panX = clamp(panX, -maxPanX, maxPanX);
    panY = clamp(panY, -maxPanY, maxPanY);
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const cssW = window.innerWidth;
    const cssH = window.innerHeight;
    view.dpr = dpr;
    view.cssW = cssW;
    view.cssH = cssH;

    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const isPortrait = cssH > cssW && cssW < 760;
    const fitScale = Math.min(cssW / (WORLD_W + 40), cssH / (WORLD_H + 50));
    // 手机竖屏适当放大，配合 2x/3x Retina 物理像素与单指拖拽，细节和招牌都更清晰好点
    const mobileScale = Math.max(fitScale * 1.6, Math.min(cssW / 500, cssH / 520));
    const baseScale = isPortrait ? mobileScale : fitScale;
    view.scale = baseScale * zoomLevel;
    clampPan();
    view.offsetX = Math.round((cssW - WORLD_W * view.scale) / 2 + panX);
    view.offsetY = Math.round((cssH - WORLD_H * view.scale) / 2 + 12 + panY);
  }

  function screenToWorld(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (clientX - rect.left - view.offsetX) / view.scale,
      y: (clientY - rect.top - view.offsetY) / view.scale
    };
  }

  function hitTest(wx, wy) {
    // 1. 优先命中招牌
    for (const s of SPOTS) {
      const w = Math.max(74, s.name.length * 13 + 18);
      if (Math.abs(wx - s.signX) <= w / 2 + 10 && Math.abs(wy - s.signY) <= 26) {
        return { kind: "spot", item: s };
      }
    }
    // 2. 命中猫猫
    for (const c of cats) {
      if (Math.hypot(wx - c.x, wy - c.y) <= 28) {
        return { kind: "cat", item: c };
      }
    }
    // 3. 命中建筑本体
    for (const s of SPOTS) {
      if (Math.hypot(wx - s.x, wy - s.y) <= 40) {
        return { kind: "spot", item: s };
      }
    }
    return null;
  }

  function walkToSpot(spot) {
    couplePos.targetX = spot.walkX;
    couplePos.targetY = spot.walkY;
    couplePos.pendingSpot = spot;
    showToast(`正牵手走向「${spot.name}」...`, 1400);
  }

  canvas.addEventListener("mousemove", (e) => {
    const p = screenToWorld(e.clientX, e.clientY);
    hoveredHit = hitTest(p.x, p.y);
    canvas.style.cursor = hoveredHit ? "pointer" : "default";
  });

  // 支持手机单指拖动小岛视野（轻点仍然是散步/互动）
  canvas.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      isDragging = true;
      dragMoved = false;
      dragStartX = e.touches[0].clientX;
      dragStartY = e.touches[0].clientY;
      dragOriginPanX = panX;
      dragOriginPanY = panY;
    },
    { passive: true }
  );

  canvas.addEventListener(
    "touchmove",
    (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - dragStartX;
      const dy = e.touches[0].clientY - dragStartY;
      if (Math.hypot(dx, dy) > 8) {
        dragMoved = true;
        panX = dragOriginPanX + dx;
        panY = dragOriginPanY + dy;
        resizeCanvas();
      }
    },
    { passive: true }
  );

  canvas.addEventListener(
    "touchend",
    () => {
      isDragging = false;
      if (dragMoved) {
        setTimeout(() => {
          dragMoved = false;
        }, 60);
      }
    },
    { passive: true }
  );

  canvas.addEventListener("click", (e) => {
    if (dragMoved) return;
    if (!document.getElementById("splash-overlay").classList.contains("hidden")) return;
    const p = screenToWorld(e.clientX, e.clientY);
    const hit = hitTest(p.x, p.y);
    if (hit && hit.kind === "spot") {
      walkToSpot(hit.item);
      return;
    }
    if (hit && hit.kind === "cat") {
      interactWithCat(hit.item);
      return;
    }
    // 点草地任意位置，两人牵手走过去
    if (
      p.x >= ISLAND_BOUNDS.minX &&
      p.x <= ISLAND_BOUNDS.maxX &&
      p.y >= ISLAND_BOUNDS.minY &&
      p.y <= ISLAND_BOUNDS.maxY
    ) {
      couplePos.targetX = p.x;
      couplePos.targetY = p.y;
      couplePos.pendingSpot = null;
      spawnHearts(p.x, p.y, 2);
    }
  });

  // ===== 猫猫互动 =====
  function interactWithCat(cat) {
    const line = cat.lines[Math.floor(Math.random() * cat.lines.length)];
    cat.bubble = line;
    cat.bubbleTimer = 190;
    spawnHearts(cat.x, cat.y - 6, 6);
    openCatModal(cat, line);
  }

  function openCatModal(cat, initialLine) {
    const savedPhoto = state.catPhotos[cat.id] || cat.photo;
    let currentLine = initialLine || cat.lines[0];

    const render = () => {
      openModal(`🐾 ${cat.name}的小窝`, `
        <div class="cat-profile">
          <div class="cat-avatar-box">
            ${
              savedPhoto
                ? `<img src="${savedPhoto}" alt="${cat.name}" />`
                : `<div style="font-size:44px;margin-bottom:6px">${cat.coat === "orange" ? "🐱" : "🐈"}</div><div>${cat.name}真猫照待放入<br/>点下方按钮可马上上传</div>`
            }
          </div>
          <div class="cat-profile-main">
            <h3 style="margin-bottom:4px">${cat.name}</h3>
            <div style="font-size:12px;color:#6c5f4e">${cat.personality}</div>
            <div class="cat-quote-box" id="cat-quote">「${currentLine}」</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="pixel-btn warm-btn" id="btn-pet-cat">✋ 摸摸${cat.name}</button>
              <button class="pixel-btn warm-btn" id="btn-feed-cat">🐟 投喂猫条</button>
              <button class="pixel-btn ghost-btn" style="color:#3c342a;background:#efe4c2" id="btn-cat-album">🖼 看猫猫相册</button>
              <button class="pixel-btn ghost-btn" style="color:#3c342a;background:#efe4c2" id="btn-set-cat-photo">📷 换封面照</button>
            </div>
          </div>
        </div>
      `);

      document.getElementById("btn-pet-cat").onclick = () => {
        currentLine = cat.lines[Math.floor(Math.random() * cat.lines.length)];
        document.getElementById("cat-quote").textContent = `「${currentLine}」`;
        spawnHearts(cat.x, cat.y - 6, 6);
        showToast(`${cat.name}舒服地打起了呼噜～`);
      };
      document.getElementById("btn-feed-cat").onclick = () => {
        currentLine = `（咔哧咔哧）${cat.name}一口炫完猫条，蹭了蹭小观和琪琪！`;
        document.getElementById("cat-quote").textContent = `「${currentLine}」`;
        spawnHearts(cat.x, cat.y - 6, 8);
      };
      document.getElementById("btn-cat-album").onclick = () => {
        renderPhotoStudio("球球 & 福福", 0);
      };
      document.getElementById("btn-set-cat-photo").onclick = () => {
        pickImages((urls) => {
          if (urls[0]) {
            state.catPhotos[cat.id] = urls[0];
            saveState();
            openCatModal(cat, `${cat.name}的萌照换好啦，超可爱！`);
          }
        }, false);
      };
    };
    render();
  }

  // ===== 通用弹窗控制器 =====
  const backdrop = document.getElementById("modal-backdrop");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalExtraBtn = document.getElementById("modal-extra-btn");

  function openModal(title, html, extra = null) {
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBody.classList.remove("cabin-lamp-off");
    if (extra) {
      modalExtraBtn.textContent = extra.label;
      modalExtraBtn.onclick = extra.onClick;
      modalExtraBtn.classList.remove("hidden");
    } else {
      modalExtraBtn.classList.add("hidden");
    }
    backdrop.classList.remove("hidden");
  }

  function closeModal() {
    backdrop.classList.add("hidden");
  }

  document.getElementById("modal-close").onclick = closeModal;
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });

  // ===== 7+2 景点交互内容 =====
  function openSpotModal(spot) {
    markVisited(spot.id);
    if (spot.type === "photo") renderPhotoStudio();
    else if (spot.type === "dock") renderDock(0);
    else if (spot.type === "letter") renderLetter();
    else if (spot.type === "cabin") renderCabin("pc");
    else if (spot.type === "quiz") renderQuiz(0, 0);
    else if (spot.type === "picnic") renderPicnic();
    else if (spot.type === "stars") renderObservatory();
    else if (spot.type === "garden") renderGarden();
    else if (spot.type === "campfire") renderCampfire(0);
  }

  // 1. 回忆照相馆（老式胶卷）
  function renderPhotoStudio(category = "全部", index = 0) {
    const allPhotos = [...DATA.photos, ...state.customPhotos];
    const categories = ["全部", "聊天名场面", "合照与日常", "球球 & 福福"];
    const filtered = category === "全部" ? allPhotos : allPhotos.filter((p) => p.category === category);
    const safeIdx = filtered.length ? ((index % filtered.length) + filtered.length) % filtered.length : 0;
    const item = filtered[safeIdx];

    openModal(
      "✦ 回忆照相馆",
      `
      <div class="film-filter-bar">
        <div class="chip-group">
          ${categories
            .map((c) => `<button class="chip ${c === category ? "active" : ""}" data-cat="${c}">${c}</button>`)
            .join("")}
        </div>
        <button class="pixel-btn warm-btn" id="btn-add-film-photo">＋ 导入新照片</button>
      </div>
      ${
        item
          ? `
        <div class="film-frame">
          <div class="film-sprockets top"></div>
          <div class="film-stage">
            <img src="${item.src}" alt="${item.caption}" />
          </div>
          <div class="film-stamp">
            <span>MEMORY ${String(safeIdx + 1).padStart(2, "0")} ▷ ${item.date}</span>
            <span>${item.category}</span>
          </div>
          <div class="film-sprockets bottom"></div>
        </div>
        <div class="film-footer">
          <button class="film-nav-btn" id="film-prev">◀</button>
          <div class="film-caption-box">
            <div class="film-caption">${item.caption}</div>
            <div class="film-meta">底片 ${safeIdx + 1} / ${filtered.length}</div>
          </div>
          <button class="film-nav-btn" id="film-next">▶</button>
        </div>
      `
          : `<div style="padding:48px 20px;text-align:center;color:#6c5f4e">
              「${category}」里还没有放照片呢～<br/>点右上角「＋ 导入新照片」或直接发照片给我，我会帮你们放进胶卷里！
            </div>`
      }
      `
    );

    modalBody.querySelectorAll(".chip").forEach((btn) => {
      btn.onclick = () => renderPhotoStudio(btn.dataset.cat, 0);
    });
    const prev = document.getElementById("film-prev");
    const next = document.getElementById("film-next");
    if (prev) prev.onclick = () => renderPhotoStudio(category, safeIdx - 1);
    if (next) next.onclick = () => renderPhotoStudio(category, safeIdx + 1);
    document.getElementById("btn-add-film-photo").onclick = () => {
      const targetCat = category === "全部" ? "合照与日常" : category;
      importPhotosToGallery(targetCat, () => renderPhotoStudio(targetCat, 999));
    };
  }

  // 2. 时光码头（7张真实里程碑船票）
  function renderDock(idx) {
    const tickets = DATA.tickets;
    const i = ((idx % tickets.length) + tickets.length) % tickets.length;
    const t = tickets[i];

    openModal(
      "✦ 时光码头 · 往日船票",
      `
      <div class="ticket-stack" id="ticket-card" title="点击翻到下一张船票">
        <div class="ticket-stub">
          <span style="font-size:10px">猫猫航线</span>
          <span class="ticket-stub-vert">往日船票</span>
          <strong style="font-size:14px">${t.no}</strong>
        </div>
        <div class="ticket-main">
          <div class="ticket-dep">
            <span>DEPARTURE · ${t.date}</span>
            <span>[${t.tag}]</span>
          </div>
          <div class="ticket-title">${t.title}</div>
          <div class="ticket-note">${t.note}</div>
          <div class="ticket-bottom">
            <span>${t.route}</span>
            <span>${DATA.couple.leftName} ⇄ ${DATA.couple.rightName}</span>
          </div>
        </div>
        <div class="ticket-side">ONE WAY TO OUR MEMORIES</div>
      </div>

      <div class="ticket-controls">
        <button class="pixel-btn warm-btn" id="tk-prev">◀ 上一张</button>
        <span>${i + 1} / ${tickets.length} · 点一下船票，翻到下一张</span>
        <button class="pixel-btn warm-btn" id="tk-next">下一张 ▶</button>
      </div>

      ${
        t.chatImage
          ? `
        <div class="ticket-chat-preview">
          <div style="font-size:12px;color:#6c5f4e;margin-bottom:8px">📎 当天的青藤聊天实拍记录（点击查看大图）</div>
          <img src="${t.chatImage}" alt="${t.title}" id="tk-chat-img" />
        </div>
      `
          : `
        <div class="ticket-chat-preview" style="font-size:12px;color:#7a6a50">
          ✨ 这一天的线下合照位置已留好，发我照片就能贴在这张船票下面！
        </div>
      `
      }
      `
    );

    document.getElementById("ticket-card").onclick = () => renderDock(i + 1);
    document.getElementById("tk-prev").onclick = () => renderDock(i - 1);
    document.getElementById("tk-next").onclick = () => renderDock(i + 1);
    const img = document.getElementById("tk-chat-img");
    if (img) {
      img.onclick = () => window.open(t.chatImage, "_blank");
    }
  }

  // 3. 悄悄话灯塔（信纸）
  function renderLetter() {
    const l = DATA.letter;
    openModal(
      "✦ 悄悄话灯塔",
      `
      <div class="letter-paper">
        <div class="letter-to">${l.to}</div>
        <div class="letter-salutation">${l.salutation}</div>
        ${l.paragraphs.map((p) => `<p>${p}</p>`).join("")}
        <div class="letter-sign">
          <strong>${l.sign}</strong>
          <span>${l.date}</span>
        </div>
      </div>
      `
    );
  }

  // 4. 双人小屋（可开关灯 + 5 个可互动物件）
  function renderCabin(activeId) {
    const item = DATA.cabinItems.find((x) => x.id === activeId) || DATA.cabinItems[0];
    openModal(
      "✦ 双人小屋",
      `
      <div class="cabin-bar">
        <span>🏠 屋里很安静，球球和福福正窝在角落打盹。</span>
        <button class="pixel-btn warm-btn" id="btn-toggle-lamp">
          ${state.lampOn ? "💡 关掉台灯" : "🌙 打开台灯"}
        </button>
      </div>
      <div class="cabin-grid">
        ${DATA.cabinItems
          .map(
            (c) => `
          <div class="cabin-card ${c.id === item.id ? "active" : ""}" data-id="${c.id}">
            <div class="icon">${c.icon}</div>
            <div class="title">${c.title}</div>
            <div class="sub">${c.subtitle}</div>
          </div>
        `
          )
          .join("")}
      </div>
      <div class="cabin-detail">
        <div>${item.content}</div>
        ${
          item.photos && item.photos.length
            ? `<div class="cabin-cat-frames">
                ${item.photos
                  .map(
                    (p) => `
                  <figure class="cabin-cat-frame">
                    <img src="${p.src}" alt="${p.name}" />
                    <figcaption>🐾 ${p.name}</figcaption>
                  </figure>
                `
                  )
                  .join("")}
              </div>`
            : ""
        }
      </div>
      `
    );

    if (!state.lampOn) modalBody.classList.add("cabin-lamp-off");

    document.getElementById("btn-toggle-lamp").onclick = () => {
      state.lampOn = !state.lampOn;
      saveState();
      renderCabin(item.id);
    };
    modalBody.querySelectorAll(".cabin-card").forEach((el) => {
      el.onclick = () => renderCabin(el.dataset.id);
    });
  }

  // 5. 默契小摊（双人问答）
  function renderQuiz(idx, score) {
    if (idx >= DATA.quizzes.length) {
      openModal(
        "✦ 默契小摊 · 结算",
        `
        <div class="quiz-box" style="text-align:center;padding:30px">
          <div style="font-size:40px;margin-bottom:10px">🐾🎉</div>
          <h3 style="margin-bottom:8px">默契测试通关：${score} / ${DATA.quizzes.length} 题！</h3>
          <p style="color:#6c5f4e;line-height:1.7;margin-bottom:18px">
            不管答对几题，球球和福福都宣布你们是全岛最合拍的组合！
          </p>
          <button class="pixel-btn primary-btn" id="btn-quiz-retry">再玩一次</button>
        </div>
        `
      );
      document.getElementById("btn-quiz-retry").onclick = () => renderQuiz(0, 0);
      return;
    }

    const q = DATA.quizzes[idx];
    openModal(
      `✦ 默契小摊（第 ${idx + 1} / ${DATA.quizzes.length} 题）`,
      `
      <div class="quiz-box">
        <div class="quiz-q">${q.q}</div>
        <div class="quiz-options">
          ${q.options.map((opt, i) => `<button class="quiz-opt" data-idx="${i}">${opt}</button>`).join("")}
        </div>
        <div id="quiz-fb"></div>
      </div>
      `
    );

    let answered = false;
    modalBody.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.onclick = () => {
        if (answered) return;
        answered = true;
        const chosen = Number(btn.dataset.idx);
        const ok = chosen === q.answer;
        btn.classList.add(ok ? "correct" : "wrong");
        if (!ok) {
          modalBody.querySelector(`.quiz-opt[data-idx="${q.answer}"]`).classList.add("correct");
        }
        const fb = document.getElementById("quiz-fb");
        fb.innerHTML = `
          <div class="quiz-feedback">
            <div>${ok ? "✅ " : "💡 "}${q.reply}</div>
            <div style="margin-top:10px;text-align:right">
              <button class="pixel-btn warm-btn" id="quiz-next">${
                idx + 1 < DATA.quizzes.length ? "下一题 ▶" : "看成绩 ▶"
              }</button>
            </div>
          </div>
        `;
        document.getElementById("quiz-next").onclick = () => renderQuiz(idx + 1, score + (ok ? 1 : 0));
      };
    });
  }

  // 6. 一起野餐
  function renderPicnic() {
    const selected = DATA.picnicItems.filter((p) => state.picnicSelected.includes(p.id));
    openModal(
      "✦ 一起野餐 · 草坪野餐角",
      `
      <div class="picnic-mat">
        ${
          selected.length
            ? selected.map((s) => `<span class="picnic-badge">${s.icon} ${s.name}</span>`).join("")
            : `<span style="color:#8b6c5c">野餐垫空空的，快挑几样喜欢的放上去～</span>`
        }
      </div>
      <div style="font-size:13px;color:#5e5140;margin-bottom:10px;text-align:center">
        ${selected.length ? selected[selected.length - 1].msg : "球球和福福正盯着小鱼干流口水…"}
      </div>
      <div class="picnic-grid">
        ${DATA.picnicItems
          .map(
            (p) => `
          <div class="picnic-item ${state.picnicSelected.includes(p.id) ? "selected" : ""}" data-id="${p.id}">
            <div style="font-size:24px;margin-bottom:4px">${p.icon}</div>
            <div>${p.name}</div>
          </div>
        `
          )
          .join("")}
      </div>
      `
    );

    modalBody.querySelectorAll(".picnic-item").forEach((el) => {
      el.onclick = () => {
        const id = el.dataset.id;
        if (state.picnicSelected.includes(id)) {
          state.picnicSelected = state.picnicSelected.filter((x) => x !== id);
        } else {
          state.picnicSelected.push(id);
        }
        saveState();
        renderPicnic();
      };
    });
  }

  // 7. 星愿观景台（点亮 6 颗星连成爱心）
  function renderObservatory(selectedWish = null) {
    // 爱心形状的 6 颗星坐标（百分比）
    const coords = [
      { x: 50, y: 28 },
      { x: 30, y: 20 },
      { x: 20, y: 48 },
      { x: 50, y: 82 },
      { x: 80, y: 48 },
      { x: 70, y: 20 }
    ];
    const allLit = state.litStars.length >= DATA.wishes.length;
    const wish = selectedWish || DATA.wishes[0];

    openModal(
      "✦ 星愿观景台 · 点亮 6 颗约定之星",
      `
      <div class="star-sky">
        <div class="star-canvas-wrap">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">
            ${
              allLit
                ? `<polygon points="50,28 30,20 20,48 50,82 80,48 70,20" fill="rgba(255,214,140,0.14)" stroke="#ffe08a" stroke-width="1.2" stroke-dasharray="2,2" />`
                : ""
            }
          </svg>
          ${DATA.wishes
            .map((w, idx) => {
              const lit = state.litStars.includes(w.id);
              const c = coords[idx];
              return `<button class="star-btn ${lit ? "lit" : ""}" style="left:${c.x}%;top:${c.y}%" data-id="${w.id}" title="${w.title}">★</button>`;
            })
            .join("")}
        </div>
        <div class="star-info">
          <div style="font-weight:700;color:#ffe69c;margin-bottom:4px">
            ${allLit ? "💖 六颗星已连成爱心！" : `已点亮 ${state.litStars.length} / 6 颗星`} · ${wish.title}
          </div>
          <div>${wish.desc}</div>
        </div>
      </div>
      `
    );

    modalBody.querySelectorAll(".star-btn").forEach((btn) => {
      btn.onclick = () => {
        const id = Number(btn.dataset.id);
        if (!state.litStars.includes(id)) {
          state.litStars.push(id);
          saveState();
        }
        const picked = DATA.wishes.find((x) => x.id === id);
        renderObservatory(picked);
      };
    });
  }

  // 8. 心愿花园（吹蜡烛）
  function renderGarden() {
    openModal(
      "✦ 心愿花园",
      `
      <div style="text-align:center;padding:24px 12px">
        <div style="font-size:52px;margin-bottom:10px">${state.candlesLit ? "🎂🕯️✨" : "🎂🎉💖"}</div>
        <h3 style="margin-bottom:8px">${state.candlesLit ? "许个小愿望，吹灭蜡烛吧" : "愿望已收到！球球和福福放起了礼花～"}</h3>
        <p style="color:#6c5f4e;line-height:1.7;margin-bottom:18px">
          愿小观和琪琪的每一个普通日子，都像今晚的像素小岛一样温柔闪光。
        </p>
        <button class="pixel-btn primary-btn" id="btn-blow-candle">
          ${state.candlesLit ? "💨 吹灭蜡烛" : "🔥 重新点亮"}
        </button>
      </div>
      `
    );
    document.getElementById("btn-blow-candle").onclick = () => {
      state.candlesLit = !state.candlesLit;
      saveState();
      spawnHearts(540, 350, 10);
      renderGarden();
    };
  }

  // 9. 围炉说说话
  function renderCampfire(idx) {
    const notes = DATA.campfireNotes;
    const i = ((idx % notes.length) + notes.length) % notes.length;
    openModal(
      "✦ 围炉说说话",
      `
      <div class="campfire-note">
        <div style="font-size:32px;margin-bottom:10px">🔥</div>
        <div style="min-height:60px">${notes[i]}</div>
        <div style="margin-top:16px;font-size:12px;opacity:0.75">炉边纸条 ${i + 1} / ${notes.length}</div>
      </div>
      <div style="margin-top:14px;text-align:center">
        <button class="pixel-btn warm-btn" id="btn-next-note">再抽一张暖心纸条 ▶</button>
      </div>
      `
    );
    document.getElementById("btn-next-note").onclick = () => renderCampfire(i + 1);
  }

  // ===== 本地导入照片工具（可先在浏览器预览，等你发来原图我再打包进项目文件） =====
  const fileInput = document.getElementById("photo-file-input");
  let fileCallback = null;

  function pickImages(cb, multiple = true) {
    fileCallback = cb;
    fileInput.multiple = multiple;
    fileInput.value = "";
    fileInput.click();
  }

  fileInput.addEventListener("change", () => {
    const files = Array.from(fileInput.files || []);
    if (!files.length || !fileCallback) return;
    Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve({ url: reader.result, name: file.name.replace(/\.[^.]+$/, "") });
            reader.readAsDataURL(file);
          })
      )
    ).then((items) => {
      const cb = fileCallback;
      fileCallback = null;
      cb(
        items.map((x) => x.url),
        items
      );
    });
  });

  function importPhotosToGallery(category = "合照与日常", onDone = null) {
    pickImages((urls, items) => {
      const today = new Date();
      const dateStr = `${today.getFullYear()}.${String(today.getMonth() + 1).padStart(2, "0")}.${String(
        today.getDate()
      ).padStart(2, "0")}`;
      items.forEach((it, idx) => {
        state.customPhotos.push({
          id: "custom_" + Date.now() + "_" + idx,
          date: dateStr,
          caption: it.name || "新珍藏的回忆",
          category,
          src: it.url
        });
      });
      saveState();
      showToast(`已成功放进照相馆 ${items.length} 张照片！`);
      if (onDone) onDone();
    }, true);
  }

  // ===== 开屏暗号锁（纯数字：20261107，支持本机记住已解锁状态） =====
  const UNLOCK_KEY = "roby_pixel_island_unlocked_v2";
  const PASSCODE_HASH = "2e29b79730260633"; // 简单混淆校验，防一眼看穿源码
  function simpleHash(str) {
    let h1 = 0xdeadbeef ^ str.length;
    let h2 = 0x41c6ce57 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
  }

  function enterIsland(silent = false) {
    const splash = document.getElementById("splash-overlay");
    splash.classList.add("fade-out");
    setTimeout(() => splash.classList.add("hidden"), 450);
    if (!silent) {
      showToast("暗号正确！欢迎上岛，球球和福福等你们好久啦～", 3600);
    }
  }

  const passcodeInput = document.getElementById("passcode-input");
  const passcodeError = document.getElementById("passcode-error");
  const passcodeBox = document.getElementById("passcode-box");
  const btnEnter = document.getElementById("btn-enter");

  function isAlreadyUnlocked() {
    try {
      return localStorage.getItem(UNLOCK_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function tryUnlock() {
    if (isAlreadyUnlocked()) {
      enterIsland(false);
      return;
    }
    const raw = (passcodeInput.value || "").replace(/\D/g, "").trim();
    if (simpleHash(raw) === PASSCODE_HASH) {
      try {
        localStorage.setItem(UNLOCK_KEY, "1");
      } catch (_) {}
      passcodeError.classList.add("hidden");
      enterIsland(false);
    } else {
      passcodeError.classList.remove("hidden");
      passcodeBox.classList.remove("shake");
      void passcodeBox.offsetWidth;
      passcodeBox.classList.add("shake");
      passcodeInput.focus();
    }
  }

  if (isAlreadyUnlocked()) {
    passcodeInput.classList.add("hidden");
    passcodeBox.querySelector(".passcode-label").textContent = "🐾 暗号已验证通过，随时欢迎回家～";
    btnEnter.textContent = "▶ 点击上岛";
  }

  btnEnter.onclick = tryUnlock;
  passcodeInput.addEventListener("input", () => {
    passcodeInput.value = passcodeInput.value.replace(/\D/g, "").slice(0, 8);
    passcodeError.classList.add("hidden");
  });
  passcodeInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") tryUnlock();
  });

  document.getElementById("btn-day").onclick = () => {
    isNight = false;
    document.body.classList.remove("mode-night");
    document.body.classList.add("mode-day");
    document.getElementById("btn-day").classList.add("active");
    document.getElementById("btn-night").classList.remove("active");
  };

  document.getElementById("btn-night").onclick = () => {
    isNight = true;
    document.body.classList.remove("mode-day");
    document.body.classList.add("mode-night");
    document.getElementById("btn-night").classList.add("active");
    document.getElementById("btn-day").classList.remove("active");
    showToast("切换至星夜模式：灯塔和篝火亮起来啦 ✨", 2200);
  };

  document.getElementById("btn-zoom").onclick = (e) => {
    zoomLevel = zoomLevel === 1 ? 1.25 : 1;
    e.target.textContent = zoomLevel === 1 ? "＋ 走近看看" : "－ 看完整小岛";
    resizeCanvas();
  };

  document.getElementById("btn-menu").onclick = () => {
    document.getElementById("menu-drawer").classList.toggle("hidden");
  };
  document.getElementById("btn-close-menu").onclick = () => {
    document.getElementById("menu-drawer").classList.add("hidden");
  };

  document.querySelectorAll(".cat-quick-btns button").forEach((btn) => {
    btn.onclick = () => {
      const cat = cats.find((c) => c.id === btn.dataset.cat);
      if (cat) {
        document.getElementById("menu-drawer").classList.add("hidden");
        couplePos.targetX = clamp(cat.x + 24, ISLAND_BOUNDS.minX, ISLAND_BOUNDS.maxX);
        couplePos.targetY = clamp(cat.y, ISLAND_BOUNDS.minY, ISLAND_BOUNDS.maxY);
        couplePos.pendingSpot = null;
        interactWithCat(cat);
      }
    };
  });

  document.getElementById("btn-upload-photos").onclick = () => {
    importPhotosToGallery("合照与日常", () => renderPhotoStudio("合照与日常", 999));
  };

  // ===== 主循环 =====
  function loop() {
    frame++;
    updateEntities();
    drawWorld();
    requestAnimationFrame(loop);
  }

  window.addEventListener("resize", resizeCanvas);
  initHUD();
  resizeCanvas();

  // 可选 URL 参数直达（例如 ?mode=night，仅当带暗号或已解锁时可跳过封面）
  const params = new URLSearchParams(window.location.search);
  const urlCode = (params.get("code") || "").replace(/\D/g, "");
  if (urlCode && simpleHash(urlCode) === PASSCODE_HASH) {
    try {
      localStorage.setItem(UNLOCK_KEY, "1");
    } catch (_) {}
    document.getElementById("splash-overlay").classList.add("hidden");
  }
  if (params.get("mode") === "night") {
    document.getElementById("btn-night").click();
  }
  const openSpotId = params.get("spot");
  if (openSpotId && isAlreadyUnlocked()) {
    const targetSpot = SPOTS.find((s) => s.id === openSpotId);
    if (targetSpot) openSpotModal(targetSpot);
  }

  loop();
})();
