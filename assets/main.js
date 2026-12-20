(function () {
  "use strict";
  const menu = document.querySelector(".menu-button");
  const nav = document.querySelector(".header-nav");
  if(menu && nav) {
    function close() { nav.classList.remove("open"); menu.setAttribute("aria-expanded","false"); }
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", e => { if(e.target.closest("a")) close(); });
    document.addEventListener("keydown", e => { if(e.key === "Escape") close(); });
    document.addEventListener("click", e => { if(!nav.contains(e.target) && !menu.contains(e.target)) close(); });
  }
  for (const link of document.querySelectorAll(".language-link")) {
    link.addEventListener("click", () => {
      if(location.hash && /^[#][a-z-]+$/.test(location.hash)) link.href = link.href.split("#")[0] + location.hash;
    });
  }
  const filters = document.querySelectorAll(".filter");
  const pubs = document.querySelectorAll(".pub");
  const count = document.querySelector(".results-count");
  const chinese = document.documentElement.lang === "zh-CN";
  filters.forEach(btn => btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    let total = 0;
    filters.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
    pubs.forEach(pub => {
      pub.hidden = filter !== "all" && !pub.dataset.category.split(" ").includes(filter);
      if(!pub.hidden) total++;
    });
    if(count) count.textContent = chinese ? "共 " + total + " 篇" : total + (total === 1 ? " publication" : " publications");
  }));
  document.querySelector('[data-filter="selected"]').click();
  document.querySelectorAll('.bib').forEach(button => {
    const field = button.parentElement.nextElementSibling;
    const label = button.textContent;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(field.value);
        button.textContent = chinese ? '已复制' : 'Copied';
        setTimeout(() => button.textContent = label, 1800);
      } catch {
        field.hidden = false;
        field.focus();
        field.select();
      }
    });
  });
  // Conceptual graph: fixed normalised positions, not experimental data.
  const canvas = document.querySelector(".graph-visual");
  if(canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    const nodes = [
      [.08,.46,4], [.17,.19,3], [.20,.74,4], [.28,.48,8], [.35,.12,3],
      [.39,.80,3], [.46,.36,4], [.62,.30,5], [.69,.12,3], [.74,.52,8],
      [.66,.75,4], [.85,.22,3], [.89,.65,5], [.95,.43,3], [.79,.88,3]
    ];
    const edges = [[0,1],[0,2],[0,3],[1,3],[1,4],[2,3],[2,5],[3,4],[3,5],[3,6],[4,6],[5,6],[6,7],[6,10],[7,8],[7,9],[7,10],[8,9],[8,11],[9,10],[9,11],[9,12],[9,13],[9,14],[10,14],[11,13],[12,13],[12,14]];
    function draw() {
      const bounds = canvas.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1,2);
      const w = bounds.width, h = bounds.height;
      if(!w || !h) return;
      canvas.width = w*dpr; canvas.height = h*dpr; ctx.scale(dpr,dpr);
      ctx.clearRect(0,0,w,h);
      const pos = nodes.map(n => [n[0]*w,n[1]*h,n[2]]);
      edges.forEach(([a,b]) => {
        ctx.beginPath();ctx.moveTo(pos[a][0],pos[a][1]);ctx.lineTo(pos[b][0],pos[b][1]);
        ctx.strokeStyle = a===6 ? "rgba(244,222,178,.7)" : "rgba(167,216,197,.43)";ctx.lineWidth = a===6?1.7:1;ctx.stroke();
      });
      pos.forEach(([x,y,r],i) => {
        ctx.beginPath();ctx.arc(x,y,r+5,0,2*Math.PI);ctx.fillStyle="rgba(185,231,209,.08)";ctx.fill();
        ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle = i===3||i===9?"#f1d8aa":i<7?"#a0d1b8":"#bce5d8";ctx.fill();
        if(i===3||i===9){ctx.strokeStyle="rgba(250,237,200,.85)";ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,r+4,0,2*Math.PI);ctx.stroke();}
      });
    }
    draw(); if("ResizeObserver" in window) new ResizeObserver(draw).observe(canvas); else window.addEventListener("resize",draw);
  }
})();
