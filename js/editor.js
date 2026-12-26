/* Kleiner Texteditor für die Infobeiträge. Neue Beiträge werden als geprüftes HTML mit Kennung
   gespeichert, ältere reine Texte bleiben unverändert lesbar. */
const RT = '<!--rt-->';
const RT_TAGS = ['P', 'DIV', 'BR', 'B', 'STRONG', 'I', 'EM', 'U', 'H3', 'UL', 'OL', 'LI', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD'];

/* Nur erlaubte Elemente übernehmen, nie Attribute: so kann kein Skript in einen Beitrag gelangen */
function rtClean(html) {
  const src = new DOMParser().parseFromString(html, 'text/html').body, out = document.createElement('div');
  (function copy(from, to) {
    from.childNodes.forEach(n => {
      if (n.nodeType === 3) return to.appendChild(document.createTextNode(n.data));
      if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TEMPLATE|IFRAME|OBJECT)$/.test(n.tagName)) return;
      const tag = /^H[1-6]$/.test(n.tagName) ? 'H3' : n.tagName;
      copy(n, RT_TAGS.includes(tag) ? to.appendChild(document.createElement(tag)) : to);
    });
  })(src, out);
  return out.innerHTML;
}
const rtHtml = body => body.startsWith(RT) ? rtClean(body.slice(RT.length))
  : body.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');
function rtText(body) {
  const d = document.createElement('div');
  d.innerHTML = rtHtml(body).replace(/<\/(p|div|li|tr|h3)>|<br>/g, '$& ').replace(/<\/t[dh]>/g, '$& ');
  return d.textContent.replace(/\s+/g, ' ').trim();
}

const rtEd = () => document.getElementById('pBody');
/* Element um die Schreibmarke, nur innerhalb des Editors */
function rtAt(selector) {
  const n = getSelection().anchorNode;
  const el = n && (n.nodeType === 1 ? n : n.parentElement).closest(selector);
  return el && el !== rtEd() && rtEd().contains(el) ? el : null;
}
function rtCmd(cmd, value) { rtEd().focus(); document.execCommand(cmd, false, value); }
function rtHeading() { rtCmd('formatBlock', rtAt('h3') ? 'div' : 'h3'); }
function rtTable() {
  if (rtAt('table')) return;
  const row = tag => `<tr>${`<${tag}><br></${tag}>`.repeat(3)}</tr>`;
  const vorher = new Set(rtEd().querySelectorAll('table'));
  rtCmd('insertHTML', `<table><tbody>${row('th')}${row('td')}${row('td')}</tbody></table><div><br></div>`);
  /* Schreibmarke in die erste Zelle setzen */
  const neu = [...rtEd().querySelectorAll('table')].find(t => !vorher.has(t));
  if (neu) getSelection().collapse(neu.rows[0].cells[0], 0);
}
function rtRow() {
  const tr = rtAt('tr'); if (!tr) return;
  const neu = document.createElement('tr');
  [...tr.cells].forEach(() => neu.insertCell().innerHTML = '<br>');
  tr.after(neu);
}
function rtCol() {
  const c = rtAt('td,th'); if (!c) return;
  const i = c.cellIndex;
  [...c.closest('table').rows].forEach(r => {
    const old = r.cells[i]; if (!old) return;
    const neu = document.createElement(old.tagName); neu.innerHTML = '<br>'; old.after(neu);
  });
}
function rtDelTable() { const t = rtAt('table'); if (t) t.remove(); }

document.addEventListener('DOMContentLoaded', () => {
  const ed = rtEd(); if (!ed) return;
  /* Knöpfe dürfen die Markierung im Text nicht aufheben */
  document.getElementById('rtBar').addEventListener('mousedown', e => e.preventDefault());
  /* "- " oder "* " am Zeilenanfang wird zur Aufzählung, "1. " zur Nummerierung */
  ed.addEventListener('input', e => {
    if (e.inputType !== 'insertText' || rtAt('li,td,th,h3')) return;
    const s = getSelection(), n = s.anchorNode;
    if (!n || n.nodeType !== 3 || (n.previousSibling && n.previousSibling.nodeName !== 'BR')) return;
    if (n.parentNode !== ed && !/^(DIV|P)$/.test(n.parentNode.nodeName)) return;
    const m = n.data.slice(0, s.anchorOffset).match(/^([-*]|1\.)[ \u00a0]$/);
    if (!m) return;
    const r = document.createRange(); r.setStart(n, 0); r.setEnd(n, s.anchorOffset);
    s.removeAllRanges(); s.addRange(r);
    document.execCommand('delete');
    document.execCommand(m[1] === '1.' ? 'insertOrderedList' : 'insertUnorderedList');
  });
  /* Eingefügtes aus Word oder Webseiten auf die erlaubten Formate kürzen */
  ed.addEventListener('paste', e => {
    e.preventDefault();
    const html = e.clipboardData.getData('text/html');
    if (html) document.execCommand('insertHTML', false, rtClean(html));
    else document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
  });
});
