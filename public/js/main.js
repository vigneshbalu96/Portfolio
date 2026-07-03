// ---- Preloader ----
(function () {
  const pre = document.getElementById("preloader");
  const fill = document.getElementById("plFill");
  const pct = document.getElementById("plPct");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let p = 0;
  const finish = () => { pre.classList.add("done"); document.body.style.overflow = ""; };
  document.body.style.overflow = "hidden";
  if (reduce) { pct.textContent = "100%"; fill.style.width = "100%"; setTimeout(finish, 200); return; }
  const t = setInterval(() => {
    p += Math.random() * 18 + 6;
    if (p >= 100) { p = 100; clearInterval(t); setTimeout(finish, 380); }
    pct.textContent = Math.floor(p) + "%";
    fill.style.width = p + "%";
  }, 130);
})();

// ---- Mobile menu ----
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
menuBtn.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("hidden");
  menuBtn.setAttribute("aria-expanded", String(!open));
});
mobileMenu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => mobileMenu.classList.add("hidden"))
);

// ---- Reveal on scroll ----
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (Math.min(i % 5, 4) * 60) + "ms";
  io.observe(el);
});

// ---- Counters ----
const reduceMo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const cio = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.count, sfx = el.dataset.suffix || "";
    if (reduceMo) { el.textContent = target + sfx; cio.unobserve(el); return; }
    let c = 0; const step = Math.max(1, Math.ceil(target / 40));
    const iv = setInterval(() => { c += step; if (c >= target) { c = target; clearInterval(iv); } el.textContent = c + sfx; }, 28);
    cio.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll("[data-count]").forEach((c) => cio.observe(c));

// ---- Year ----
document.getElementById("year").textContent = new Date().getFullYear();

// ---- Contact form ----
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = form.querySelector("button[type=submit]");
  const data = { name: form.name.value, email: form.email.value, message: form.message.value };
  btn.disabled = true; btn.textContent = "SENDING...";
  status.classList.remove("hidden"); status.classList.remove("text-red-400"); status.classList.add("text-term");
  status.textContent = "> transmitting...";
  try {
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const j = await r.json();
    if (r.ok && j.ok) { status.textContent = "> " + j.message; form.reset(); }
    else { status.classList.remove("text-term"); status.classList.add("text-red-400"); status.textContent = "> error: " + (j.error || "try again"); }
  } catch (err) {
    status.classList.remove("text-term"); status.classList.add("text-red-400");
    status.textContent = "> network error — email vigneshbalu96@gmail.com directly.";
  } finally {
    btn.disabled = false; btn.textContent = "SEND_MESSAGE →";
  }
});
