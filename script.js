/* =====================================================
   CONFIG  -  Yahan apni details daalo
   ===================================================== */
const CONFIG = {
  // Is email par contact form ke messages aayenge
  CONTACT_EMAIL: "sachinky46@gmail.com",
  // true = pehle Formsubmit se direct inbox me bhejega, fail hua to mail app khulega
  USE_FORMSUBMIT: true,
};

/* ---------- Year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Particle network background ---------- */
(function () {
  const canvas = document.getElementById("bg");
  const ctx = canvas.getContext("2d");
  let w, h, particles;
  const mouse = { x: null, y: null };

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(120, Math.floor((w * h) / 14000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 1.6 + 0.6,
    }));
  }
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener("mouseleave", () => { mouse.x = mouse.y = null; });
  resize();

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(47,140,255,.9)";
      ctx.shadowColor = "#2f8cff";
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) {
          ctx.strokeStyle = `rgba(23,67,255,${(1 - d / 130) * 0.45})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      if (mouse.x !== null) {
        const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (dm < 170) {
          ctx.strokeStyle = `rgba(47,140,255,${(1 - dm / 170) * 0.7})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
          p.x += (mouse.x - p.x) * 0.002;
          p.y += (mouse.y - p.y) * 0.002;
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ---------- Cursor glow + scroll progress ---------- */
const glow = document.getElementById("cursorGlow");
window.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});
const progress = document.getElementById("progress");
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  progress.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
});

/* ---------- Mobile menu ---------- */
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
burger.addEventListener("click", () => menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("open")));

/* ---------- Typing effect ---------- */
(function () {
  const roles = ["Python Developer", "Automation Builder", "Data Dashboard Creator", "Web Enthusiast"];
  const el = document.getElementById("typed");
  let r = 0, c = 0, del = false;
  function tick() {
    const word = roles[r];
    el.textContent = word.slice(0, c);
    if (!del && c < word.length) { c++; setTimeout(tick, 90); }
    else if (!del) { del = true; setTimeout(tick, 1300); }
    else if (c > 0) { c--; setTimeout(tick, 45); }
    else { del = false; r = (r + 1) % roles.length; setTimeout(tick, 300); }
  }
  tick();
})();

/* ---------- Scroll reveal, skill bars, counters ---------- */
function countUp(el) {
  const target = +el.dataset.count;
  const suffix = el.dataset.suffix || "";
  const dur = 1500;
  const start = performance.now();
  function step(now) {
    const t = Math.min((now - start) / dur, 1);
    el.textContent = Math.floor(target * (1 - Math.pow(1 - t, 3))) + suffix;
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("show");
    e.target.querySelectorAll(".bar i").forEach((b) => (b.style.width = b.dataset.w + "%"));
    e.target.querySelectorAll(".num").forEach(countUp);
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 0.08 + "s";
  io.observe(el);
});

/* ---------- 3D tilt + spotlight on cards ---------- */
document.querySelectorAll(".tilt").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const rx = ((y / r.height) - 0.5) * -12;
    const ry = ((x / r.width) - 0.5) * 12;
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    card.style.setProperty("--mx", x + "px");
    card.style.setProperty("--my", y + "px");
  });
  card.addEventListener("mouseleave", () => { card.style.transform = ""; });
});

/* ---------- Contact form ---------- */
(function () {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("status");
  const btn = document.getElementById("sendBtn");

  function setStatus(msg, type) {
    statusEl.textContent = msg;
    statusEl.className = "status mono " + (type || "");
  }

  function validateField(input) {
    const wrap = input.closest(".field");
    const err = wrap.querySelector(".err");
    const v = input.value.trim();
    let msg = "";
    if (!v) msg = "Ye field zaroori hai";
    else if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = "Write your correct Email";
    else if (input.minLength > 0 && v.length < input.minLength) msg = "limited words " + input.minLength + " characters likho";
    wrap.classList.toggle("invalid", !!msg);
    err.textContent = msg;
    return !msg;
  }

  form.querySelectorAll("input:not(.hp), textarea").forEach((i) => {
    i.addEventListener("blur", () => validateField(i));
    i.addEventListener("input", () => { if (i.closest(".field").classList.contains("invalid")) validateField(i); });
  });

  function openMailApp(data) {
    const body = `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`;
    window.location.href =
      `mailto:${CONFIG.CONTACT_EMAIL}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    setStatus("", "");

    const fields = [...form.querySelectorAll("input:not(.hp), textarea")];
    const ok = fields.map(validateField).every(Boolean);
    if (!ok) { setStatus("> error: form me galtiyan hain, check karo", "error"); return; }

    // spam bot trap
    if (document.getElementById("honey").value) return;

    if (!CONFIG.CONTACT_EMAIL || CONFIG.CONTACT_EMAIL.includes("example.com")) {
      setStatus("> setup needed: script.js me CONFIG.CONTACT_EMAIL apna email daalo", "error");
      return;
    }

    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      subject: form.subject.value.trim(),
      message: form.message.value.trim(),
    };

    btn.classList.add("loading");
    setStatus("> transmitting message", "info");

    if (CONFIG.USE_FORMSUBMIT) {
      try {
        const res = await fetch("https://formsubmit.co/ajax/" + encodeURIComponent(CONFIG.CONTACT_EMAIL), {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            _subject: "Portfolio: " + data.subject,
            message: data.message,
            _template: "table",
            _captcha: "false",
          }),
        });
        const json = await res.json();
        if (res.ok && (json.success === "true" || json.success === true)) {
          setStatus("> success: message bhej diya gaya! Jaldi reply milega.", "success");
          form.reset();
          form.querySelectorAll(".field").forEach((f) => f.classList.remove("invalid"));
          btn.classList.remove("loading");
          return;
        }
        throw new Error(json.message || "send failed");
      } catch (err) {
        setStatus("> direct send fail hua, aapka mail app khul raha hai...", "info");
        setTimeout(() => { openMailApp(data); btn.classList.remove("loading"); }, 900);
        return;
      }
    }

    openMailApp(data);
    btn.classList.remove("loading");
    setStatus("> mail app khul gaya, wahan se send dabao", "success");
  });
})();
