/* Roman Gods and Cults: search page. Reads data/deities.json (built by scripts/build_site_data.py) and searches it in the browser. */
(() => {
  const $ = id => document.getElementById(id);
  const PAGE = 100;
  const FIELDS = ['q', 'place', 'topic', 'group', 'being', 'domain', 'gclass', 'wg', 'pclass', 'culture', 'tribe', 'sort'];
  let C = {}, ROWS = [], HAY = [], found = [], shown = 0;

  // Fold case and accents; I/J and U/V are interchangeable in Latin spellings
  const fold = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/j/g, 'i').replace(/v/g, 'u');
  const words = s => fold(s).match(/[a-z0-9]+/g) || [];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const match = (hay, q) => words(q).every(w => hay.includes(' ' + w));
  const split = s => String(s || '').split(';').map(x => x.trim()).filter(Boolean);
  const tribeNames = s => split(s).map(x => x.replace(/\s*\(.*\)\s*$/, '').trim()).filter(Boolean);

  async function init() {
    $('state').textContent = 'Loading data...';
    const res = await fetch(new URL('data/deities.json', location.href));
    if (!res.ok) throw new Error('data file not found');
    const d = await res.json();
    d.cols.forEach((k, i) => C[k] = i);
    ROWS = d.rows;
    const h = (r, ks) => ' ' + words(ks.map(k => r[C[k]]).join(' ')).join(' ');
    HAY = ROWS.map(r => ({
      name: h(r, ['name', 'ns', 'other']),
      place: h(r, ['sites', 'locb', 'loce', 'prov', 'prev', 'tribes']),
      topic: h(r, ['for', 'domain', 'rites', 'symbols', 'fest', 'priest', 'notes', 'type', 'sub'])
    }));
    const fill = (id, vals) => $(id).insertAdjacentHTML('beforeend',
      [...new Set(vals.filter(Boolean))].sort((a, b) => a.localeCompare(b)).map(v => `<option>${esc(v)}</option>`).join(''));
    fill('group', ROWS.map(r => r[C.group])); fill('being', ROWS.map(r => r[C.being]));
    fill('domain', ROWS.flatMap(r => split(r[C.domain]))); fill('gclass', ROWS.map(r => r[C.gclass]));
    fill('pclass', ROWS.map(r => r[C.pclass])); fill('culture', ROWS.map(r => r[C.culture])); fill('tribe', ROWS.flatMap(r => tribeNames(r[C.tribes])));
    const p = new URLSearchParams(location.search);
    FIELDS.forEach(f => { if (p.get(f)) $(f).value = p.get(f); });
    $('go').disabled = false;
    $('state').textContent = `Ready: ${ROWS.length} gods and cults loaded. Type a name or place, choose a filter, then press Search (or press Search to list everything).`;
    if (FIELDS.some(f => f !== 'sort' && p.get(f))) search();
  }

  function search() {
    const v = id => $(id).value;
    found = [];
    ROWS.forEach((r, i) => {
      const h = HAY[i];
      if (v('q') && !match(h.name, v('q'))) return;
      if (v('place') && !match(h.place, v('place'))) return;
      if (v('topic') && !match(h.topic, v('topic'))) return;
      if (v('group') && r[C.group] !== v('group')) return;
      if (v('being') && r[C.being] !== v('being')) return;
      if (v('domain') && !split(r[C.domain]).includes(v('domain'))) return;
      if (v('gclass') && r[C.gclass] !== v('gclass')) return;
      if (v('pclass') && r[C.pclass] !== v('pclass')) return;
      if (v('culture') && r[C.culture] !== v('culture')) return;
      if (v('tribe') && !tribeNames(r[C.tribes]).includes(v('tribe'))) return;
      if (v('wg') && !fold(r[C.wgender]).startsWith(fold(v('wg')))) return;
      found.push(i);
    });
    const s = v('sort');
    const key = { name: i => fold(ROWS[i][C.name]), edh: i => -(ROWS[i][C.edh] || 0), rib: i => -(ROWS[i][C.rib] || 0), file: i => i }[s] || (i => fold(ROWS[i][C.name]));
    found.sort((a, b) => { const x = key(a), y = key(b); return x < y ? -1 : x > y ? 1 : a - b; });
    $('rows').innerHTML = ''; shown = 0;
    render();
    $('state').textContent = found.length ? `${found.length} ${found.length === 1 ? 'entry' : 'entries'} found` : 'No matches. Try fewer letters or remove a filter.';
    const p = new URLSearchParams();
    FIELDS.forEach(f => { if ($(f).value && !(f === 'sort' && $(f).value === 'name')) p.set(f, $(f).value); });
    history.replaceState(null, '', p.toString() ? '?' + p.toString() : location.pathname);
  }

  function render() {
    const part = found.slice(shown, shown + PAGE);
    $('rows').insertAdjacentHTML('beforeend', part.map(i => rowHtml(ROWS[i])).join(''));
    shown += part.length;
    $('more').hidden = shown >= found.length;
    $('more').textContent = `Show more (${found.length - shown} left)`;
  }

  const para = (label, s) => s ? `<p><b>${label}:</b> ${esc(s)}</p>` : '';
  const tags = s => split(s).map(x => `<span class="tag">${esc(x)}</span>`).join('');

  function rowHtml(r) {
    const g = k => r[C[k]];
    const ins = [g('edh') != null ? `${g('edh').toLocaleString()} in the Empire` : '', g('rib') ? `${g('rib')} in Britain` : ''].filter(Boolean).join('; ') || '-';
    return `<tr class="hit" tabindex="0"><td><b>${esc(g('name'))}</b><div class="sub">${esc(g('culture'))}</div></td>
<td>${esc(g('group'))}<div class="sub">${esc(g('type'))}${g('being') ? ' · ' + esc(g('being')) : ''}</div></td>
<td>${tags(g('domain'))}</td><td>${esc(g('pclass'))}<div class="sub">${esc(g('gender'))}</div></td><td class="src">${esc(ins)}</td></tr>
<tr class="det" hidden><td colspan="5">${para('What the name means', g('meaning'))}${para('Also known as', g('other'))}${para('Worshipped for', g('for'))}${para('Rites and rituals', g('rites'))}${para('Where and by whom', g('prev'))}${para('Associated tribes', g('tribes'))}${para('Worshippers', g('wgender'))}${para('Sacred sites', g('sites'))}${para('Symbols and animals', g('symbols'))}${para('Festivals', g('fest'))}${para('Priesthood', g('priest'))}${para('How Romans saw the god', g('view'))}${para('Notes', g('notes'))}${para('From the dictionaries', g('dict'))}${g('prov') ? `<p class="sub">Inscriptions by province (EDH): ${esc(g('prov'))}</p>` : ''}${g('sources') ? `<p class="sub">Ancient sources: ${esc(g('sources'))}</p>` : ''}${g('msrc') ? `<p class="sub">Meaning of the name: ${esc(g('msrc'))}</p>` : ''}${g('upd') ? `<p class="sub">Last updated: ${esc(g('upd'))}</p>` : ''}</td></tr>`;
  }

  document.addEventListener('click', e => {
    const r = e.target.closest('tr.hit'); if (!r || e.target.closest('a')) return;
    const d = r.nextElementSibling; d.hidden = !d.hidden; r.classList.toggle('open', !d.hidden);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.closest('tr.hit')) e.target.click(); });
  $('form').addEventListener('submit', e => { e.preventDefault(); search(); });
  $('more').addEventListener('click', render);
  $('clear').addEventListener('click', () => {
    $('form').reset(); $('rows').innerHTML = ''; $('more').hidden = true; found = []; shown = 0;
    history.replaceState(null, '', location.pathname); $('state').textContent = 'Ready.';
  });
  init().catch(e => { $('state').textContent = 'Could not load the data: ' + e.message; });
})();
