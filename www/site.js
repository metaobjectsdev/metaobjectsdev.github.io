/* metaobjects.dev — the only script on the site. Every page reads and works without it:
   it adds the copy buttons, the phone menu, the Docs menu, tabs, the current entry in the
   page index, and the connectors on the home page's workbench. */
(() => {
  /* ---- sections that moved off the home page: an old link to one opens its new page ---- */
  if (location.pathname === "/" || location.pathname === "/index.html") {
    const moved = {
      "#drift": "/checks.html",
      "#generators": "/generators.html",
      "#includes": "/generators.html#includes",
      "#deep": "/generators.html#modeling",
      "#compare": "/compare.html",
      "#keep-your-orm": "/compare.html#your-orm",
      "#spec-driven": "/compare.html#spec-driven",
      "#requirements": "/requirements.html",
      "#packages": "/getting-started.html#packages",
      "#introduction-video": "/videos.html#introduction",
      "#help": "/story.html#help",
      "#origin": "/story.html",
    };
    if (moved[location.hash]) { location.replace(moved[location.hash]); return; }
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const small = matchMedia("(max-width: 1279px)");
  const phone = matchMedia("(max-width: 699px)");

  /* ---- phone menu ---- */
  const header = $(".site-header");
  const toggle = $(".nav-toggle");
  if (header && toggle) {
    const setOpen = (open) => {
      header.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", () => setOpen(!header.classList.contains("nav-open")));
    header.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && header.classList.contains("nav-open")) { setOpen(false); toggle.focus(); }
    });
    $$("nav a", header).forEach((a) => a.addEventListener("click", () => setOpen(false)));
  }

  /* ---- stacked tables on a phone: each cell carries its column's heading ---- */
  $$("table.stack-table").forEach((t) => {
    const heads = $$("thead th", t).map((th) => th.textContent.trim());
    $$("tbody tr", t).forEach((tr) => [...tr.children].forEach((td, i) => td.setAttribute("data-th", heads[i] || "")));
  });

  /* ---- copy buttons: one per code block, in its title bar ---- */
  const addCopy = (bar, pre) => {
    if (!bar || !pre || !navigator.clipboard) return;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "copy";
    b.textContent = "Copy";
    b.setAttribute("aria-live", "polite");
    let timer;
    b.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent.replace(/\n$/, "") + "\n");
        b.textContent = "Copied";
      } catch {
        b.textContent = "Copy failed";
      }
      clearTimeout(timer);
      timer = setTimeout(() => { b.textContent = "Copy"; }, 1500);
    });
    bar.append(b);
  };
  $$(".pane").forEach((p) => addCopy($("header", p), $("pre", p)));
  $$("figure.code").forEach((f) => addCopy($("figcaption", f), $(":scope > pre", f)));

  /* ---- tabs: parallel versions of one sample. data-tabs="phone" only folds on a phone. ---- */
  let uid = 0;
  $$("[data-tabs]").forEach((box) => {
    const panels = $$(":scope > [data-tab]", box);
    if (panels.length < 2) return;
    const list = document.createElement("div");
    list.className = "tabs-list";
    list.setAttribute("role", "tablist");
    if (box.getAttribute("aria-label")) list.setAttribute("aria-label", box.getAttribute("aria-label"));
    const tabs = panels.map((panel, i) => {
      const t = document.createElement("button");
      t.type = "button";
      t.setAttribute("role", "tab");
      t.textContent = panel.dataset.tab;
      panel.id = panel.id || `tab-panel-${++uid}`;
      t.setAttribute("aria-controls", panel.id);
      t.addEventListener("click", () => select(i));
      t.addEventListener("keydown", (e) => {
        const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        const next = (i + step + tabs.length) % tabs.length;
        select(next);
        tabs[next].focus();
      });
      list.append(t);
      return t;
    });
    function select(n) {
      panels.forEach((p, i) => p.classList.toggle("tab-off", i !== n));
      tabs.forEach((t, i) => {
        t.setAttribute("aria-selected", String(i === n));
        t.tabIndex = i === n ? 0 : -1;
      });
      box.dispatchEvent(new CustomEvent("tabchange", { bubbles: true }));
    }
    box.prepend(list);
    select(0);
  });

  /* ---- the Docs menu in the header: a button and the links under it ---- */
  $$(".nav-group").forEach((g) => {
    const btn = $(".nav-group-btn", g);
    const set = (open) => { g.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
    btn.addEventListener("click", () => set(!g.classList.contains("open")));
    document.addEventListener("click", (e) => { if (!g.contains(e.target)) set(false); });
    document.addEventListener("focusin", (e) => { if (!g.contains(e.target)) set(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && g.classList.contains("open")) { set(false); btn.focus(); }
    });
  });

  /* ---- the page index: open beside the page on a wide screen, a bar at the foot otherwise ---- */
  const toc = $("details.toc");
  if (toc) {
    const summary = $("summary", toc);
    const now = $(".now", toc);
    const links = $$("a[href^='#']", toc);
    const place = () => { toc.open = !small.matches; toc.classList.add("ready"); };
    place();
    small.addEventListener("change", place);
    summary.addEventListener("click", (e) => { if (!small.matches) e.preventDefault(); });
    links.forEach((a) => a.addEventListener("click", () => { if (small.matches) toc.open = false; }));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && small.matches && toc.open) { toc.open = false; summary.focus(); }
    });
    document.addEventListener("click", (e) => { if (small.matches && toc.open && !toc.contains(e.target)) toc.open = false; });

    const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const targets = [...byId.keys()].map((id) => document.getElementById(id)).filter(Boolean);
    const mark = () => {
      /* the last section whose top has passed a line a quarter of the way down the window */
      const line = innerHeight * 0.25;
      let current = null;
      for (const t of targets) { if (t.getBoundingClientRect().top <= line) current = t; }
      /* the last section is short: at the foot of the page it is the current one */
      if (current && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = targets[targets.length - 1];
      links.forEach((a) => a.removeAttribute("aria-current"));
      const a = current && byId.get(current.id);
      if (a) a.setAttribute("aria-current", "true");
      if (now) now.textContent = a ? a.textContent : "";
    };
    let queued = false;
    addEventListener("scroll", () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; mark(); });
    }, { passive: true });
    mark();
  }

  /* ---- click-to-play YouTube embeds: upgrade each fallback link into a real <button>
     and insert the youtube-nocookie iframe only when the visitor presses play ---- */
  $$(".yt-frame[data-yt-id]").forEach((frame) => {
    if (frame.dataset.ytReady) return;
    frame.dataset.ytReady = "1";

    const id = frame.dataset.ytId;
    const title = frame.dataset.ytTitle || "Video";
    const link = $("a.yt-link", frame);
    if (!id || !link) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "yt-trigger";
    button.setAttribute("aria-label", `Play video: ${title}`);
    button.append(...link.childNodes);
    link.replaceWith(button);

    button.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.className = "yt-embed";
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1`;
      iframe.title = title;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.setAttribute("allowfullscreen", "");
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      frame.replaceChildren(iframe);
      iframe.focus();
    }, { once: true });
  });

  /* ---- the workbench: one field traced from the model into each generated file ---- */
  const stage = $(".stage");
  if (stage) {
    const svg = $(".wires", stage);
    const model = $(".model", stage);
    /* the middle of a pane's first run of highlighted lines */
    const span = (pane) => {
      const first = $(".hl", pane);
      let last = first;
      while (last.nextElementSibling && last.nextElementSibling.classList.contains("hl")) last = last.nextElementSibling;
      return (first.getBoundingClientRect().top + last.getBoundingClientRect().bottom) / 2;
    };
    const shown = (el) => el.getClientRects().length > 0;
    let first = true;
    const draw = () => {
      const sr = stage.getBoundingClientRect();
      const mr = model.getBoundingClientRect();
      const outs = $$(".out", stage).filter(shown).filter((p) => $(".hl", p));
      svg.setAttribute("viewBox", `0 0 ${sr.width} ${sr.height}`);
      if (!outs.length) { svg.innerHTML = ""; return; }
      const y0 = span(model) - sr.top;
      const rects = outs.map((p) => p.getBoundingClientRect());
      const beside = rects[0].left > mr.right + 20;
      const r = 10;
      /* the lowest edge of whatever sits above this pane: the channel a wire runs along is
         the gap between the two */
      const channel = (pr) => {
        let above = beside ? -Infinity : mr.bottom;
        for (const o of rects) if (o.bottom <= pr.top + 1) above = Math.max(above, o.bottom);
        return above === -Infinity ? null : (above + pr.top) / 2 - sr.top;
      };
      const firstLeft = Math.min(...rects.map((q) => q.left));
      let out = "";
      outs.forEach((p, n) => {
        const pr = rects[n];
        const x1 = pr.left - sr.left, y1 = span(p) - sr.top;
        let d;
        if (beside) {
          const x0 = mr.right - sr.left;
          const near = pr.left - firstLeft < 2;
          if (near) {
            const c = (x1 - x0) * 0.6;
            d = `M${x0} ${y0} C ${x0 + c} ${y0}, ${x1 - c} ${y1}, ${x1} ${y1}`;
          } else {
            /* a farther column: run along the channel between the two rows, then turn in */
            const rowTwoTop = Math.max(...rects.map((q) => q.top));
            const rowOneBottom = Math.max(...rects.filter((q) => q.top < rowTwoTop - 1).map((q) => q.bottom));
            const gapY = (rowOneBottom + rowTwoTop) / 2 - sr.top;
            const gx = firstLeft - sr.left, x2 = x1 - 17, up = y1 < gapY ? -1 : 1;
            d = `M${x0} ${y0} C ${x0 + (gx - x0) * 0.6} ${y0}, ${x0 + (gx - x0) * 0.4} ${gapY}, ${gx} ${gapY} L ${x2 - r} ${gapY} Q ${x2} ${gapY} ${x2} ${gapY + up * r} L ${x2} ${y1 - up * r} Q ${x2} ${y1} ${x2 + r} ${y1} L ${x1} ${y1}`;
          }
        } else {
          /* the model is above: down the gutter beside it, along the gap over the pane's row,
             then into the pane */
          const x0 = mr.left - sr.left;
          const gutter = Math.max(6, Math.min(11, (sr.left - stage.parentElement.getBoundingClientRect().left) / 2));
          const gx = x0 - gutter, k = Math.min(r, gutter);
          if (pr.left - mr.left < 2) {
            d = `M${x0} ${y0} L ${gx + k} ${y0} Q ${gx} ${y0} ${gx} ${y0 + k} L ${gx} ${y1 - k} Q ${gx} ${y1} ${gx + k} ${y1} L ${x1} ${y1}`;
          } else {
            const cy = channel(pr);
            const x2 = x1 - Math.min(15, (pr.left - Math.max(...rects.filter((q) => q.right < pr.left).map((q) => q.right))) / 2);
            d = `M${x0} ${y0} L ${gx + k} ${y0} Q ${gx} ${y0} ${gx} ${y0 + k} L ${gx} ${cy - k} Q ${gx} ${cy} ${gx + k} ${cy} L ${x2 - r} ${cy} Q ${x2} ${cy} ${x2} ${cy + r} L ${x2} ${y1 - r} Q ${x2} ${y1} ${x2 + Math.min(r, x1 - x2)} ${y1} L ${x1} ${y1}`;
          }
        }
        out += `<path d="${d}" style="--n:${n}"/><circle cx="${x1}" cy="${y1}" r="3.5" style="--n:${n}"/>`;
      });
      const xs = beside ? mr.right - sr.left : mr.left - sr.left;
      out += `<circle class="ring" cx="${xs}" cy="${y0}" r="5"/>`;
      svg.innerHTML = out;
      $$("path", svg).forEach((p) => p.style.setProperty("--len", p.getTotalLength()));
      if (first) {
        first = false;
        svg.classList.add("draw");
        setTimeout(() => svg.classList.remove("draw"), 1600);
      }
    };
    const ready = () => { draw(); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ready); else addEventListener("load", ready);
    addEventListener("load", () => { if (!first) draw(); });
    addEventListener("resize", () => { if (!first) draw(); });
    stage.addEventListener("tabchange", () => { if (!first) draw(); });
    phone.addEventListener("change", () => { if (!first) draw(); });
  }
})();
