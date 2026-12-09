/* Shiporix site: progressive enhancement only. Every page works without this script. No tracking, no network calls except the local search index. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.body.dataset.root || './';
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable: ignore */ } },
  };

  // theme
  const tb = $('.theme-btn');
  const applyTheme = (t) => { document.documentElement.dataset.theme = t; tb.setAttribute('aria-pressed', String(t === 'dark')); };
  applyTheme(document.documentElement.dataset.theme || 'light');
  tb.addEventListener('click', () => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; applyTheme(t); try { localStorage.setItem('shiporix:theme', t); } catch { /* ignore */ } });

  // mobile menu
  const mb = $('.menu-btn'), nav = $('#nav');
  mb.addEventListener('click', () => { const open = nav.dataset.open !== 'true'; nav.dataset.open = String(open); mb.setAttribute('aria-expanded', String(open)); });

  // copy buttons
  $$('pre').forEach((pre) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'copy'; b.textContent = 'Copy';
    b.addEventListener('click', async () => {
      const text = pre.querySelector('code').textContent;
      try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; } catch { b.textContent = 'Press Ctrl+C'; const r = document.createRange(); r.selectNodeContents(pre.querySelector('code')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
      setTimeout(() => { b.textContent = 'Copy'; }, 1800);
    });
    pre.append(b);
  });

  // site search
  const q = $('#q'), box = $('#results');
  let index = null;
  fetch(root + 'assets/search-index.json').then((r) => r.json()).then((d) => { index = d; q.disabled = false; }).catch(() => { $('.search').hidden = true; });
  const render = (list, term) => {
    box.hidden = !term;
    if (!term) return;
    box.innerHTML = list.length ? '<ul>' + list.map((e) => `<li><a href="${root}${e.u}"><strong>${esc(e.t)}</strong> <small>${esc(e.k)}</small><small>${esc(e.s.slice(0, 90))}</small></a></li>`).join('') + '</ul>' : '<p>No results.</p>';
  };
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  q.addEventListener('input', () => {
    const term = q.value.trim().toLowerCase();
    if (!index || !term) return render([], '');
    const words = term.split(/\s+/);
    render(index.filter((e) => words.every((w) => (e.t + ' ' + e.s + ' ' + e.k).toLowerCase().includes(w))).slice(0, 8), term);
  });
  q.addEventListener('keydown', (e) => { if (e.key === 'Escape') { q.value = ''; render([], ''); } if (e.key === 'ArrowDown') { const a = $('a', box); if (a) { e.preventDefault(); a.focus(); } } if (e.key === 'Enter') { const a = $('a', box); if (a) location.href = a.href; } });
  box.addEventListener('keydown', (e) => { if (e.key === 'Escape') { q.focus(); render([], ''); } const links = $$('a', box), i = links.indexOf(document.activeElement); if (e.key === 'ArrowDown' && links[i + 1]) { e.preventDefault(); links[i + 1].focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); (links[i - 1] || q).focus(); } });
  document.addEventListener('click', (e) => { if (!e.target.closest('.search')) box.hidden = true; });

  // directory: filters + favorites
  const dir = $('#dir');
  if (dir) {
    const cards = $$('.card', dir), groups = $$('.group', dir);
    const f = { q: $('#f-q'), cat: $('#f-cat'), lvl: $('#f-lvl'), oss: $('#f-oss'), free: $('#f-free'), fav: $('#f-fav') };
    const key = 'shiporix:favs';
    let favs = new Set(store.get(key, []));
    const paintFav = (c) => { const on = favs.has(c.dataset.id), b = $('.fav', c); b.setAttribute('aria-pressed', String(on)); b.firstElementChild.textContent = on ? '♥' : '♡'; };
    cards.forEach((c) => { paintFav(c); $('.fav', c).addEventListener('click', () => { favs.has(c.dataset.id) ? favs.delete(c.dataset.id) : favs.add(c.dataset.id); store.set(key, [...favs]); paintFav(c); apply(); }); });
    const apply = () => {
      const term = f.q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      cards.forEach((c) => {
        const ok = term.every((w) => c.dataset.text.includes(w)) && (!f.cat.value || c.dataset.cat === f.cat.value) && (!f.lvl.value || c.dataset.level.split(' ').includes(f.lvl.value))
          && (!f.oss || !f.oss.checked || c.dataset.oss === 'true') && (!f.free.checked || c.dataset.free === 'true') && (!f.fav.checked || favs.has(c.dataset.id));
        c.hidden = !ok; if (ok) shown++;
      });
      groups.forEach((g) => { g.hidden = !$$('.card', g).some((c) => !c.hidden); });
      $('#count').textContent = `Showing ${shown} of ${dir.dataset.total}`;
      $('#empty').hidden = shown !== 0;
    };
    const ft = $('.favtools');
    if (ft) {
      ft.hidden = false;
      $('#fav-export').addEventListener('click', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ favorites: [...favs] }, null, 2)], { type: 'application/json' })); a.download = 'shiporix-favorites.json'; a.click(); URL.revokeObjectURL(a.href); });
      $('#fav-import').addEventListener('change', async (e) => {
        try {
          const d = JSON.parse(await e.target.files[0].text()); const ids = new Set(cards.map((c) => c.dataset.id));
          if (!Array.isArray(d.favorites)) throw new Error('bad file');
          favs = new Set(d.favorites.filter((x) => typeof x === 'string' && ids.has(x))); store.set(key, [...favs]); cards.forEach(paintFav); apply();
        } catch { alert('That file is not a valid Shiporix favorites export.'); }
        e.target.value = '';
      });
    }
    Object.values(f).filter(Boolean).forEach((el) => el.addEventListener('input', apply));
    $('#f-reset').addEventListener('click', () => setTimeout(apply));
    apply();
    if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }
})();
