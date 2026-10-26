"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Port of the design's assets/site.js. It wires DOM behaviour onto the server-rendered markup
// (data-* hooks) and re-runs per route; every listener is bound to an AbortController so
// navigation never stacks handlers. Forms post to our own APIs instead of opening WhatsApp.

export default function Interactions() {
  const pathname = usePathname();
  useEffect(() => {
    const ac = new AbortController();
    init(ac.signal);
    return () => ac.abort();
  }, [pathname]);
  return null;
}

type El = HTMLElement;
const $ = <T extends Element = El>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = El>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));

function init(signal: AbortSignal) {
  const on = (t: EventTarget, type: string, fn: (e: Event) => void) => t.addEventListener(type, fn, { signal });

  /* ---------- chip groups: single-select, restyled from data-on / data-off ---------- */
  function setChip(group: El, value: string) {
    const onStyle = group.getAttribute("data-on") || "";
    const offStyle = group.getAttribute("data-off") || "";
    $$("[data-chip]", group).forEach((b) => {
      const active = b.getAttribute("data-chip") === value;
      b.setAttribute("style", active ? onStyle : offStyle);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    group.setAttribute("data-value", value);
  }
  function chipValue(group: El | null) {
    if (!group) return "";
    if (group.hasAttribute("data-value")) return group.getAttribute("data-value") || "";
    const p = $("[data-chip][aria-pressed=\"true\"]", group);
    return p ? p.getAttribute("data-chip") || "" : "";
  }
  $$("[data-chips]").forEach((group) => {
    on(group, "click", (e) => {
      const b = (e.target as El).closest<El>("[data-chip]");
      if (!b || !group.contains(b)) return;
      setChip(group, b.getAttribute("data-chip") || "");
      group.dispatchEvent(new CustomEvent("chipchange", { detail: b.getAttribute("data-chip") }));
    });
  });

  /* ---------- simple category filters (Treatments, Transformations, Magazines) ---------- */
  if (!$("[data-grid]")) {
    const catGroup = $("[data-chips=\"cat\"]");
    if (catGroup) {
      const items = $$("article[data-cat]");
      const countEl = $("[data-count]");
      on(catGroup, "chipchange", (e) => {
        const v = (e as CustomEvent<string>).detail;
        let n = 0;
        items.forEach((it) => {
          const show = v === "all" || it.getAttribute("data-cat") === v;
          it.style.display = show ? "" : "none";
          if (show) n++;
        });
        if (countEl) countEl.textContent = String(n);
      });
      // Deep link: /v2/treatments?cat=hair
      const pre = new URLSearchParams(location.search).get("cat");
      const chip = pre && $(`[data-chip="${CSS.escape(pre)}"]`, catGroup);
      if (chip) chip.click();
    }
  }

  /* ---------- before / after compare slider ---------- */
  $$("[data-compare]").forEach((box) => {
    const range = $<HTMLInputElement>("input[type=range]", box);
    const before = $("[data-cmp-before]", box);
    const moves = $$("[data-cmp-move]", box);
    if (!range || !before) return;
    const upd = () => {
      const v = Number(range.value);
      before.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
      moves.forEach((m) => { m.style.left = v + "%"; });
    };
    on(range, "input", upd);
    on(range, "change", upd);
  });

  /* ---------- carousel (Experiences) ---------- */
  $$("[data-carousel]").forEach((car) => {
    const slides = $$("[data-slide]", car);
    let i = Math.max(0, slides.findIndex((s) => s.style.display !== "none"));
    const show = (k: number) => {
      i = (k + slides.length) % slides.length;
      slides.forEach((s, j) => { s.style.display = j === i ? "flex" : "none"; });
    };
    on(car, "click", (e) => {
      if ((e.target as El).closest("[data-prev]")) show(i - 1);
      if ((e.target as El).closest("[data-next]")) show(i + 1);
    });
  });

  /* ---------- at-home / studio toggle (Treatment detail) ---------- */
  const modeGroup = $("[data-chips=\"mode\"]");
  if (modeGroup) {
    on(modeGroup, "click", (e) => {
      const b = (e.target as El).closest<El>("[data-mode]");
      if (!b) return;
      const m = b.getAttribute("data-mode");
      $$("[data-mode]", modeGroup).forEach((x) => {
        const active = x === b;
        x.setAttribute("style", (active ? modeGroup.getAttribute("data-on") : modeGroup.getAttribute("data-off")) || "");
        x.setAttribute("aria-pressed", active ? "true" : "false");
      });
      $$("[data-mode-panel]").forEach((p) => {
        p.style.display = p.getAttribute("data-mode-panel") === m ? "flex" : "none";
      });
    });
  }

  /* ---------- blog: search + topic filter + featured + pagination ---------- */
  const grid = $("[data-grid]");
  const search = $<HTMLInputElement>("[data-search]");
  const cats = $("[data-chips=\"cat\"]");
  if (grid && search && cats) {
    const PER = 9;
    const posts = $$("[data-post]", grid);
    const featured = $("[data-featured]");
    const heading = $("[data-heading]");
    const result = $("[data-result]");
    const empty = $("[data-empty]");
    const pager = $("[data-pager]");
    let page = 0;
    const labels: Record<string, string> = {};
    $$("[data-chip]", cats).forEach((b) => { labels[b.getAttribute("data-chip") || ""] = (b.firstChild?.textContent || "").trim(); });

    const render = () => {
      const cat = chipValue(cats) || "all";
      const q = (search.value || "").trim().toLowerCase();
      const list = posts.filter((p) =>
        (cat === "all" || p.getAttribute("data-cat") === cat) &&
        (!q || (p.getAttribute("data-title") || "").toLowerCase().includes(q)));
      const showFeat = cat === "all" && !q && list.length > 0;
      if (featured) featured.style.display = showFeat ? "" : "none";
      const rest = showFeat ? list.slice(1) : list;
      const pages = Math.max(1, Math.ceil(rest.length / PER));
      if (page > pages - 1) page = pages - 1;
      const visible = rest.slice(page * PER, page * PER + PER);
      posts.forEach((p) => { p.style.display = visible.includes(p) ? "flex" : "none"; });
      if (heading) heading.textContent = q ? `Results for “${search.value.trim()}”` : (cat === "all" ? "All articles" : labels[cat]);
      if (result) result.textContent = list.length + (list.length === 1 ? " article" : " articles");
      if (empty) empty.style.display = list.length ? "none" : "block";
      if (pager) {
        pager.style.display = pages > 1 ? "flex" : "none";
        const prev = pager.firstElementChild as HTMLButtonElement, next = pager.lastElementChild as HTMLButtonElement;
        $$(".pg", pager).forEach((b) => b.remove());
        for (let k = 0; k < pages; k++) {
          const b = document.createElement("button");
          b.className = "pg";
          b.textContent = String(k + 1).padStart(2, "0");
          b.setAttribute("data-page", String(k));
          if (k === page) { b.setAttribute("aria-current", "page"); b.style.cssText = "background:#14110F;color:#F4F0EA"; }
          pager.insertBefore(b, next);
        }
        prev.disabled = page === 0;
        next.disabled = page === pages - 1;
      }
    };
    on(search, "input", () => { page = 0; render(); });
    on(cats, "chipchange", () => { page = 0; render(); });
    if (empty) on(empty, "click", (e) => {
      if (!(e.target as El).closest("[data-clear]")) return;
      search.value = ""; setChip(cats, "all"); page = 0; render();
    });
    if (pager) on(pager, "click", (e) => {
      const b = (e.target as El).closest<HTMLButtonElement>("button");
      if (!b || b.disabled) return;
      if (b.hasAttribute("data-page")) page = Number(b.getAttribute("data-page"));
      else if (b === pager.firstElementChild) page--;
      else if (b === pager.lastElementChild) page++;
      render();
      grid.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    render();
  }

  /* ---------- magazines lightbox ---------- */
  const mwrap = $("[data-modal-wrap]");
  if (mwrap) {
    const cards = $$("[data-mag]");
    let cur = 0;
    let lastFocus: El | null = null;
    const fill = (k: number) => {
      cur = (k + cards.length) % cards.length;
      const c = cards[cur];
      const img = $<HTMLImageElement>("[data-m-img]", mwrap);
      if (img) img.src = c.getAttribute("data-img") || "";
      ["pub", "type", "title"].forEach((f) => {
        const el = $(`[data-m-${f}]`, mwrap);
        if (el) el.textContent = c.getAttribute(`data-${f}`) || "";
      });
      const cover = $("[data-m-cover]", mwrap);
      if (cover) cover.className = "cover " + (c.getAttribute("data-tone") || "");
      $("[data-modal]", mwrap)?.setAttribute("aria-label", c.getAttribute("data-pub") + " feature");
    };
    const open = (k: number) => { lastFocus = document.activeElement as El; fill(k); mwrap.style.display = "block"; document.body.style.overflow = "hidden"; $("[data-close]", mwrap)?.focus(); };
    const close = () => { mwrap.style.display = "none"; document.body.style.overflow = ""; lastFocus?.focus(); };
    cards.forEach((c, k) => on(c, "click", () => open(k)));
    on(mwrap, "click", (e) => {
      if ((e.target as El).closest("[data-close]") || e.target === $("[data-modal]", mwrap)) close();
      if ((e.target as El).closest("[data-m-next]")) fill(cur + 1);
    });
    on(document, "keydown", (e) => { if ((e as KeyboardEvent).key === "Escape" && mwrap.style.display !== "none") close(); });
    signal.addEventListener("abort", () => { document.body.style.overflow = ""; });
  }

  /* ---------- booking: concern → area options ---------- */
  const concernSel = $<HTMLSelectElement>("[data-concern-select]");
  const areaSel = $<HTMLSelectElement>("[data-area-select]");
  if (concernSel && areaSel) {
    const syncAreas = () => {
      const areas: string[] = JSON.parse(concernSel.selectedOptions[0]?.getAttribute("data-areas") || "[]");
      const keep = areaSel.value;
      areaSel.innerHTML = "";
      areas.forEach((a) => areaSel.add(new Option(a, a, false, a === keep)));
      const wrap = areaSel.closest<El>("[data-area-wrap]");
      if (wrap) wrap.style.display = areas.length ? "" : "none";
      areaSel.required = areas.length > 0;
    };
    on(concernSel, "change", syncAreas);
    syncAreas();
  }

  /* ---------- lead forms (booking + contact) → /api/consultation ---------- */
  const val = (form: HTMLFormElement, name: string) =>
    ((form.querySelector<HTMLInputElement>(`[name="${name}"]`)?.value) || "").trim();
  $$<HTMLFormElement>("[data-wa-form]").forEach((form) => {
    const kind = form.getAttribute("data-wa-form");
    on(form, "submit", async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const btn = form.querySelector<HTMLButtonElement>("button[type=submit]");
      const err = $("[data-form-error]", form);
      const extra = (pairs: [string, string][]) => pairs.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join(" · ");

      let payload: Record<string, string>;
      if (kind === "booking") {
        if (!val(form, "city")) {
          const sel = form.querySelector<HTMLSelectElement>("[name=\"city\"]")!;
          sel.focus(); sel.setCustomValidity("Please choose your city"); sel.reportValidity(); sel.setCustomValidity("");
          return;
        }
        const concernOpt = form.querySelector<HTMLSelectElement>("[name=\"concern\"]")?.selectedOptions[0];
        const concern = concernOpt?.value ? concernOpt.getAttribute("data-title") || concernOpt.textContent?.trim() || "" : "";
        const area = val(form, "area");
        payload = {
          name: val(form, "name"),
          phone: `${val(form, "code")} ${val(form, "phone")}`.trim(),
          email: val(form, "email"),
          serviceOfInterest: concern ? `${concern}${area ? ` — ${area}` : ""}` : "General consultation",
          ...(concern ? { concern, areaOfConcern: area } : {}),
          callbackTime: val(form, "callbackTime"),
          message: [val(form, "message"), extra([["City", val(form, "city")], ["Gender", chipValue($("[data-chips=\"gender\"]", form))], ["Age", chipValue($("[data-chips=\"age\"]", form))]])].filter(Boolean).join("\n\n"),
        };
      } else {
        payload = {
          name: val(form, "name"),
          phone: val(form, "phone"),
          email: val(form, "email"),
          serviceOfInterest: `Contact — ${chipValue($("[data-chips=\"topic\"]", form)) || "General"}`,
          message: [val(form, "message"), extra([["City", val(form, "city")]])].filter(Boolean).join("\n\n"),
        };
      }

      if (btn) btn.disabled = true;
      if (err) err.textContent = "";
      try {
        const res = await fetch("/api/consultation", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        const data = await res.json();
        if (!data.success) throw new Error(data.message);
        const fw = $("[data-form-wrap]"), sw = $("[data-sent-wrap]");
        if (fw && sw) { fw.style.display = "none"; sw.style.display = "block"; }
        else if (btn?.firstChild) { btn.firstChild.textContent = "Request received — we'll call you "; }
      } catch (ex) {
        if (err) err.textContent = (ex as Error).message || "Something went wrong. Please call +91 97735 79126.";
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  });
  const reset = $("[data-reset]");
  if (reset) on(reset, "click", () => {
    const fw = $("[data-form-wrap]"), sw = $("[data-sent-wrap]");
    if (!fw || !sw) return;
    $<HTMLFormElement>("form", fw)?.reset();
    fw.style.display = "block"; sw.style.display = "none";
  });

  /* ---------- newsletter → /api/newsletter ---------- */
  $$<HTMLFormElement>(".sk-sub").forEach((form) => {
    on(form, "submit", async (e) => {
      e.preventDefault();
      const input = $<HTMLInputElement>("input[type=email]", form);
      const btn = $<HTMLButtonElement>("button", form);
      if (!input || !btn) return;
      if (!input.checkValidity()) { input.reportValidity(); return; }
      btn.disabled = true;
      try {
        const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: input.value }) });
        const data = await res.json();
        if (btn.firstChild) btn.firstChild.textContent = data.success ? "Thank you " : (data.message || "Try again ") + " ";
      } catch {
        if (btn.firstChild) btn.firstChild.textContent = "Try again ";
      } finally {
        btn.disabled = false;
      }
    });
  });

  /* ---------- copy link ---------- */
  $$("[data-copy]").forEach((b) => {
    on(b, "click", () => {
      const url = b.getAttribute("data-copy") || location.href;
      const done = () => {
        const s = $("[data-copied]"); if (!s) return;
        s.textContent = "Link copied";
        setTimeout(() => { s.textContent = ""; }, 2000);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, done); else done();
    });
  });

  /* ---------- mobile menu: close on outside click / Escape ---------- */
  const menu = $<HTMLDetailsElement>(".sk-m");
  if (menu) {
    on(document, "click", (e) => { if (menu.open && !menu.contains(e.target as Node)) menu.open = false; });
    on(document, "keydown", (e) => { if ((e as KeyboardEvent).key === "Escape" && menu.open) { menu.open = false; $("summary", menu)?.focus(); } });
  }
}
