// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // Saw left, saw right, again, until it is a tray
  function scene(p) {
    const C = [[0.06, 0.2, 0], [0.27, 0.42, 1], [0.5, 0.6, 0], [0.62, 0.74, 1]], L = [240, 226]; let cut = null, n = 0; const H = [[240, 180, 62, 0], [226, 116, 0]]; let a = 240, b = 226;
    C.forEach(([s, e, k], i) => { if (p > s && p < e) cut = [k, (p - s) / (e - s)]; if (p >= e) { n = i + 1; } }); a = n > 2 ? 0 : n > 0 ? 160 : 240; b = n > 3 ? 0 : n > 1 ? 84 : 226; if (n === 3) { a = 0; }
    const y = 508 - Math.min(Math.max(a, b), 999) + (Math.abs(a - b)) * 0.22, t = Math.max(-13, Math.min(13, (Math.atan2(b - a, 330) * -180) / Math.PI)); const j = n < 4 && !cut ? Math.sin(p * 160) * 1.2 : 0; $("tb").setAttribute("transform", `translate(0 ${y}) rotate(${t + j} 300 0)`);
    $("l1").setAttribute("d", a ? `M116 0H154V${a}H116Z` : "M0 0"); $("l2").setAttribute("d", b ? `M446 0H484V${b}H446Z` : "M0 0"); $("cp").setAttribute("transform", `translate(${n < 4 ? t * 6 : 0} 0)`);
    const sx = cut ? (cut[0] ? 465 : 135) : 760, sy = cut ? 508 - (cut[0] ? [0, 100, 0, 60][[0, 1, 2, 3][C.findIndex((q) => p > q[0] && p < q[1])]] : [90, 0, 120, 0][C.findIndex((q) => p > q[0] && p < q[1])]) : 640; $("sa").setAttribute("transform", `translate(${sx + (cut ? Math.sin(cut[1] * 40) * 46 : 0)} ${sy})`); $("sa").style.opacity = cut ? 1 : 0;
    $("pc").innerHTML = [[60, 560, 12, 80], [500, 566, -20, 100], [170, 580, 80, 110], [400, 574, 96, 60]].slice(0, n).map(([x, yy, r, h]) => `<path d="M-16 ${-h / 2}H16V${h / 2}H-16Z" transform="translate(${x} ${yy}) rotate(${r + 80})"/>`).join(""); const q = part(p, 0.06, 0.74); $("du").setAttribute("d", `M${300 - 190 * q} 560Q300 ${560 - 60 * q} ${300 + 190 * q} 560Z`);
  }
  const AT = [0, 0.25, 0.5, 0.77]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
