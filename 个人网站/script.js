// ========== 猫眼追踪鼠标 ==========

const pupilLeft = document.getElementById("pupilLeft");
const pupilRight = document.getElementById("pupilRight");
const eyeLeft = document.querySelector(".eye-left");
const eyeRight = document.querySelector(".eye-right");

const MAX_PUPIL_OFFSET_X = 10;
const MAX_PUPIL_OFFSET_Y = 10;

document.addEventListener("mousemove", (e) => {
  movePupil(eyeLeft, pupilLeft, e.clientX, e.clientY);
  movePupil(eyeRight, pupilRight, e.clientX, e.clientY);
});

document.addEventListener("touchmove", (e) => {
  const touch = e.touches[0];
  movePupil(eyeLeft, pupilLeft, touch.clientX, touch.clientY);
  movePupil(eyeRight, pupilRight, touch.clientX, touch.clientY);
});

function movePupil(eye, pupil, mouseX, mouseY) {
  const eyeRect = eye.getBoundingClientRect();
  const eyeCenterX = eyeRect.left + eyeRect.width / 2;
  const eyeCenterY = eyeRect.top + eyeRect.height / 2;

  const deltaX = mouseX - eyeCenterX;
  const deltaY = mouseY - eyeCenterY;
  const angle = Math.atan2(deltaY, deltaX);
  const distance = Math.min(
    Math.sqrt(deltaX * deltaX + deltaY * deltaY) * 0.06,
    1
  );

  const offsetX = Math.cos(angle) * distance * MAX_PUPIL_OFFSET_X;
  const offsetY = Math.sin(angle) * distance * MAX_PUPIL_OFFSET_Y;

  pupil.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
}

// ========== 密码验证 ==========
const CORRECT_PASSWORD = "8888";
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const password = passwordInput.value;

  const btn = loginForm.querySelector(".login-btn");

  if (password === CORRECT_PASSWORD) {
    btn.textContent = "验证通过 ✓";
    btn.style.background = "linear-gradient(135deg, #66bb6a, #43a047)";
    btn.style.opacity = "1";

    setTimeout(() => {
      window.location.href = "home.html";
    }, 500);
  } else {
    btn.textContent = "密码错误 ✗";
    btn.style.background = "linear-gradient(135deg, #ef5350, #e53935)";
    btn.style.boxShadow = "0 4px 15px rgba(229,57,53,0.35)";
    passwordInput.style.borderColor = "#ef5350";
    passwordInput.style.animation = "shake 0.4s ease";

    setTimeout(() => {
      btn.textContent = "登 录";
      btn.style.background = "linear-gradient(135deg, #e8976c, #d47850)";
      btn.style.boxShadow = "0 4px 15px rgba(212,120,80,0.3)";
      passwordInput.style.borderColor = "#e8d5c8";
      passwordInput.style.animation = "";
      passwordInput.value = "";
      passwordInput.focus();
    }, 1000);
  }
});

// ========== 猫咪眨眼动画 ==========
function blinkCat() {
  const eyes = document.querySelectorAll(".eye");
  eyes.forEach((eye) => {
    eye.style.transform = "scaleY(0.1)";
    eye.style.transition = "transform 0.1s ease";
  });

  setTimeout(() => {
    eyes.forEach((eye) => {
      eye.style.transform = "scaleY(1)";
      eye.style.transition = "transform 0.15s ease";
    });
  }, 120);

  setTimeout(blinkCat, 2000 + Math.random() * 4000);
}

blinkCat();
