// ========== 小宝互动系统 ==========

// ---- 状态 ----
const state = {
  hunger: 80,    // 0-100, 越低越饿
  happy: 70,     // 0-100
  name: "小宝"
};

// ---- DOM 元素 ----
const catBig = document.getElementById("catBig");
const catArea = document.getElementById("catArea");
const pupilBigLeft = document.getElementById("pupilBigLeft");
const pupilBigRight = document.getElementById("pupilBigRight");
const eyeBigLeft = document.querySelector(".eye-big-left");
const eyeBigRight = document.querySelector(".eye-big-right");
const speechBubble = document.getElementById("speechBubble");
const heartEffect = document.getElementById("heartEffect");
const eatEffect = document.getElementById("eatEffect");
const hungerFill = document.getElementById("hungerFill");
const happyFill = document.getElementById("happyFill");
const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const chatSendBtn = document.getElementById("chatSendBtn");

// ---- 更新状态条 ----
function updateStatusBars() {
  hungerFill.style.width = state.hunger + "%";
  happyFill.style.width = state.happy + "%";

  // 颜色变化
  if (state.hunger < 30) {
    hungerFill.style.background = "linear-gradient(90deg, #ff4444, #ff6b6b)";
  } else if (state.hunger < 60) {
    hungerFill.style.background = "linear-gradient(90deg, #ffa726, #ff8c42)";
  } else {
    hungerFill.style.background = "linear-gradient(90deg, #66bb6a, #43a047)";
  }

  if (state.happy < 30) {
    happyFill.style.background = "linear-gradient(90deg, #90a4ae, #b0bec5)";
  } else {
    happyFill.style.background = "linear-gradient(90deg, #ff7eb3, #ff4081)";
  }
}

// ---- 对话气泡 ----
let bubbleTimer = null;
function showBubble(text, duration = 3000) {
  speechBubble.textContent = text;
  speechBubble.classList.add("show");
  if (bubbleTimer) clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => {
    speechBubble.classList.remove("show");
  }, duration);
}

// ---- 猫眼追踪 ----
const MAX_OFFSET_X = 12;
const MAX_OFFSET_Y = 12;

function movePupilBig(eye, pupil, mx, my) {
  const rect = eye.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = mx - cx;
  const dy = my - cy;
  const angle = Math.atan2(dy, dx);
  const dist = Math.min(Math.sqrt(dx*dx + dy*dy) * 0.05, 1);
  const ox = Math.cos(angle) * dist * MAX_OFFSET_X;
  const oy = Math.sin(angle) * dist * MAX_OFFSET_Y;
  pupil.style.transform = `translate(${ox}px, ${oy}px)`;
}

document.addEventListener("mousemove", (e) => {
  movePupilBig(eyeBigLeft, pupilBigLeft, e.clientX, e.clientY);
  movePupilBig(eyeBigRight, pupilBigRight, e.clientX, e.clientY);
});

document.addEventListener("touchmove", (e) => {
  const t = e.touches[0];
  movePupilBig(eyeBigLeft, pupilBigLeft, t.clientX, t.clientY);
  movePupilBig(eyeBigRight, pupilBigRight, t.clientX, t.clientY);
});

// ---- 眨眼 ----
function blinkBig() {
  const eyes = document.querySelectorAll(".eye-big");
  eyes.forEach(e => { e.style.transform = "scaleY(0.08)"; e.style.transition = "transform 0.1s ease"; });
  setTimeout(() => {
    eyes.forEach(e => { e.style.transform = "scaleY(1)"; e.style.transition = "transform 0.15s ease"; });
  }, 120);
  setTimeout(blinkBig, 2000 + Math.random() * 4000);
}
blinkBig();

// ---- 抚摸猫 ----
catBig.addEventListener("click", (e) => {
  e.stopPropagation();
  petCat(e);
});

function petCat(e) {
  // 弹跳动画
  catBig.classList.add("petted");
  setTimeout(() => catBig.classList.remove("petted"), 400);

  // 爱心特效
  const hearts = ["❤️", "💕", "💖", "💗", "💝", "😻"];
  const count = 3 + Math.floor(Math.random() * 3);
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = 30 + Math.random() * 40 + "%";
    heart.style.top = 30 + Math.random() * 40 + "%";
    heart.style.animationDelay = i * 0.12 + "s";
    heartEffect.appendChild(heart);
    setTimeout(() => heart.remove(), 1500);
  }

  // 增加开心值
  state.happy = Math.min(100, state.happy + 8);
  updateStatusBars();

  // 气泡
  const msgs = [
    "喵呜~ 好舒服！", "咕噜咕噜~", "再摸一下嘛~", "嘻嘻，好开心！", "喵~ 最喜欢你了！",
    "呼噜呼噜~", "好幸福呀！", "喵！别停嘛~"
  ];
  showBubble(msgs[Math.floor(Math.random() * msgs.length)], 2500);
}

// ---- 喂食 ----
document.querySelectorAll(".food-item").forEach(item => {
  item.addEventListener("click", () => {
    const name = item.dataset.name;
    const hungerVal = parseInt(item.dataset.hunger);
    const emoji = item.dataset.emoji;

    // 吃东西特效
    const eatEl = document.createElement("span");
    eatEl.className = "eat-emoji";
    eatEl.textContent = emoji;
    eatEl.style.left = 50 + (Math.random() - 0.5) * 30 + "%";
    eatEl.style.top = 40 + (Math.random() - 0.5) * 20 + "%";
    eatEffect.appendChild(eatEl);
    setTimeout(() => eatEl.remove(), 1200);

    // 弹跳
    catBig.classList.add("petted");
    setTimeout(() => catBig.classList.remove("petted"), 400);

    // 提升饱腹度
    state.hunger = Math.min(100, state.hunger + hungerVal);
    state.happy = Math.min(100, state.happy + 5);
    updateStatusBars();

    // 气泡
    const foodMsgs = [
      `啊呜~ ${name}好好吃！`, `喵！${name}是我的最爱！`, `吧唧吧唧~ 谢谢！`,
      `美味！还有吗？`, `嗷呜~ ${name}太棒了！`, `喵喵！好吃好吃！`
    ];
    showBubble(foodMsgs[Math.floor(Math.random() * foodMsgs.length)], 2500);

    // 聊天消息
    addCatMessage(`（开心地吃掉了${emoji}${name}）喵~ 好好吃！谢谢你！`);
  });
});

// ---- 聊天系统 ----
const catReplies = {
  greeting: [
    "喵~ 你好呀！我是小宝 🐱", "嗨！来找小宝玩啦？", "喵呜~ 欢迎欢迎！",
    "你好！今天想跟小宝聊什么呀？"
  ],
  love: [
    "喵~ 小宝也喜欢你！💕", "嘻嘻，好害羞~", "我也爱你！喵呜~",
    "❤️ 小宝最幸福了！"
  ],
  food: [
    "喵！说到吃的我就精神了！🐟", "我想吃小鱼干~", "肚子有点饿了...",
    "罐头！罐头！喵呜~"
  ],
  play: [
    "来摸摸我的头吧！", "喵~ 想玩逗猫棒！", "快来跟我玩呀~",
    "我可以在你旁边打滚哦！"
  ],
  sleep: [
    "呼噜...呼噜...有点困了...", "zzZ... 啊！我没睡着！", "午后的阳光好适合睡觉...",
    "喵~ 借你的腿当枕头可以吗？"
  ],
  name: [
    "对呀，我叫小宝！", "小宝就是我，我就是小宝~", "喵！你叫我吗？", "小宝在此！"
  ],
  mood: [
    "喵呜~ 现在心情超好！", "有小鱼干心情就会更好！", "和你在一起就很开心呀~",
    "💖 开心开心！"
  ],
  thanks: [
    "不客气喵~", "嘿嘿，应该的！", "你开心我就开心！", "喵~ 随时为你服务！"
  ],
  default: [
    "喵？", "喵喵喵~", "嗯嗯！", "有道理喵~", "哈哈哈喵~",
    "小宝表示赞同！", "喵呜？不太懂，但是你说得对！", "嘿嘿~",
    "可以再说一遍吗？喵~", "喵星人表示理解！"
  ]
};

function getCatReply(msg) {
  const lower = msg.toLowerCase();
  if (/你好|嗨|hello|hi|嘿|哈喽/.test(lower)) return randomFrom(catReplies.greeting);
  if (/爱|喜欢|想你|可爱/.test(lower)) return randomFrom(catReplies.love);
  if (/吃|饿|鱼|罐头|饼干|牛奶|食物|喂/.test(lower)) return randomFrom(catReplies.food);
  if (/玩|摸|逗|互动|游戏/.test(lower)) return randomFrom(catReplies.play);
  if (/睡|困|累|休息|懒/.test(lower)) return randomFrom(catReplies.sleep);
  if (/名字|叫|小宝|称呼/.test(lower)) return randomFrom(catReplies.name);
  if (/开心|心情|高兴|快乐/.test(lower)) return randomFrom(catReplies.mood);
  if (/谢谢|感谢|thank/.test(lower)) return randomFrom(catReplies.thanks);
  return randomFrom(catReplies.default);
}

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function addCatMessage(text) {
  const div = document.createElement("div");
  div.className = "chat-msg cat-msg";
  div.innerHTML = '<span class="msg-avatar">🐱</span><span class="msg-text">' + text + '</span>';
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addUserMessage(text) {
  const div = document.createElement("div");
  div.className = "chat-msg user-msg";
  div.innerHTML = '<span class="msg-avatar">😊</span><span class="msg-text">' + text + '</span>';
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage() {
  const msg = chatInput.value.trim();
  if (!msg) return;

  addUserMessage(msg);
  chatInput.value = "";

  // 小宝打字效果
  setTimeout(() => {
    const reply = getCatReply(msg);
    addCatMessage(reply);
    showBubble(reply, 3000);

    // 聊天也加一点开心值
    state.happy = Math.min(100, state.happy + 2);
    updateStatusBars();
  }, 600 + Math.random() * 600);
}

chatSendBtn.addEventListener("click", sendMessage);
chatInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

// ---- 饥饿度随时间下降 ----
setInterval(() => {
  state.hunger = Math.max(0, state.hunger - 1);
  if (state.hunger < 30 && state.hunger > 25) {
    showBubble("喵...小宝有点饿了...", 3000);
    addCatMessage("（肚子咕咕叫）喵~ 有没有好吃的呀？");
  }
  if (state.hunger < 15 && state.hunger > 10) {
    showBubble("好饿呀...喵呜...😿", 3000);
    addCatMessage("喵呜...小宝好饿...");
  }
  if (state.hunger === 0) {
    state.happy = Math.max(0, state.happy - 2);
  }
  updateStatusBars();
}, 15000); // 每15秒降1点

// ---- 开心值自然衰减 ----
setInterval(() => {
  state.happy = Math.max(0, state.happy - 0.5);
  updateStatusBars();
}, 20000);

// ---- 初始化 ----
updateStatusBars();
showBubble("喵~ 欢迎回来！我是小宝 🐱", 4000);
