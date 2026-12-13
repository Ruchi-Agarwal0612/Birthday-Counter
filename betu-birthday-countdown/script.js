// Original target date from your script
const DEFAULT_TARGET_STR = "2026-11-06T10:12:56";
let target = new Date(DEFAULT_TARGET_STR);

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const subtitleEl = document.getElementById("subtitle-text");
const statusBadgeEl = document.getElementById("status-badge");
const celebrationEl = document.getElementById("celebration-message");
const targetInputEl = document.getElementById("target-input");
const targetDisplayEl = document.getElementById("target-display");
const updateBtn = document.getElementById("update-btn");
const resetBtn = document.getElementById("reset-btn");

let confettiTriggered = false;

function pad(num) {
  return String(num).padStart(2, "0");
}

function formatForInput(date) {
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  const seconds = pad(date.getSeconds());
  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
}

function updateTargetDisplay() {
  targetInputEl.value = formatForInput(target);
  targetDisplayEl.textContent = `Target: ${target.toLocaleString()}`;
}

function updateCountdown() {
  const cur = new Date();
  const s = target - cur;

  if (s <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";

    statusBadgeEl.textContent = "Celebration Time!";
    subtitleEl.textContent = "The wait is over!";
    celebrationEl.classList.remove("hidden");

    if (!confettiTriggered) {
      confettiTriggered = true;
      launchConfetti();
    }
    return;
  }

  celebrationEl.classList.add("hidden");
  statusBadgeEl.textContent = "Counting Down";
  subtitleEl.textContent = "Betu's Birthday countdown starts in:";

  const Days = Math.floor(s / (1000 * 60 * 60 * 24));
  const Hours = Math.floor((s / (1000 * 60 * 60)) % 24);
  const minute = Math.floor((s / (1000 * 60)) % 60);
  const seconds = Math.floor((s / 1000) % 60);

  daysEl.textContent = pad(Days);
  hoursEl.textContent = pad(Hours);
  minutesEl.textContent = pad(minute);
  secondsEl.textContent = pad(seconds);
}

updateBtn.addEventListener("click", () => {
  if (!targetInputEl.value) return;
  const parsed = new Date(targetInputEl.value);
  if (!isNaN(parsed.getTime())) {
    target = parsed;
    confettiTriggered = false;
    updateTargetDisplay();
    updateCountdown();
  }
});

resetBtn.addEventListener("click", () => {
  target = new Date(DEFAULT_TARGET_STR);
  confettiTriggered = false;
  updateTargetDisplay();
  updateCountdown();
});

// Lightweight celebration confetti
function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#ff4d6d", "#ffbe0b", "#3a86ff", "#8338ec", "#06d6a0"];
  const pieces = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    size: Math.random() * 8 + 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    speedY: Math.random() * 3 + 2,
    speedX: Math.random() * 2 - 1,
    angle: Math.random() * 360,
    spin: Math.random() * 6 - 3
  }));

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.angle += p.spin;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.angle * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });

    frame++;
    if (frame < 300) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  animate();
}

updateTargetDisplay();
updateCountdown();
setInterval(updateCountdown, 1000);
