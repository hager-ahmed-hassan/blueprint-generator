import{Aa as C,Ba as H,Ca as s,Da as x,Ea as J,Fa as Z,Oa as q,P as L,Q as N,Ua as W,W as k,X as P,a as R,b as F,c as E,da as $,fa as p,ka as b,oa as z,qa as V,ra as G,sa as S,ta as D,ua as j,va as o,wa as a,xa as K,ya as B,za as A}from"./chunk-MMPACB3H.js";function ae(t){let e=t.type.replace(/\?+$/,""),n=t.name.toLowerCase();return e==="bool"?"bool":e==="int"||e==="long"||e==="decimal"||e==="double"||e==="float"?"number":e==="DateOnly"?"date":e==="DateTime"||e==="DateTimeOffset"?"datetime":/status|state|role|priority|type|kind/.test(n)?"select":/description|body|note|content|comment|summary|address/.test(n)?"textarea":"text"}function oe(t){let e=t.note.split("/").map(n=>n.trim()).filter(Boolean);return e.length>1&&e.every(n=>n.length<=24)?e:[]}function se(t){return{name:t.name,module:t.moduleName,description:t.description,fields:t.properties.map(e=>({name:e.name,kind:ae(e),required:e.required,isKey:e.isKey,options:oe(e)})),relations:t.relationships.map(e=>({kind:e.kind,target:e.target}))}}function X(t){return"blueprint-"+t.id.slice(0,8)+"-site"}function Y(t){let e=t.entities.map(se),n={project:{title:t.title,description:t.description,scale:t.scaleLabel,complexity:t.estimate.complexityLabel,weeks:t.estimate.estimatedWeeks,modules:t.modules.map(r=>({key:r.key,name:r.name,purpose:r.purpose})),endpoints:t.endpoints.map(r=>({module:r.moduleName,method:r.method,path:r.path})),summary:t.summary},entities:e};return[{name:"index.html",content:ue(t)},{name:"styles.css",content:pe},{name:"data.js",content:"window.BLUEPRINT_SITE = "+JSON.stringify(n,null,2)+`;
`},{name:"app.js",content:ce},{name:"README.md",content:le(t,e)}]}function Q(t){let e=n=>t.find(r=>r.name===n)?.content??"";return e("index.html").replace('<link rel="stylesheet" href="styles.css">',`<style>
`+e("styles.css")+`
</style>`).replace('<script src="data.js"><\/script>',`<script>
`+e("data.js")+`
<\/script>`).replace('<script src="app.js"><\/script>',`<script>
`+e("app.js")+`
<\/script>`)}function ue(t){let e=de(t.title);return["<!doctype html>",'<html lang="ar" dir="rtl">',"<head>",'  <meta charset="utf-8">','  <meta name="viewport" content="width=device-width, initial-scale=1">',"  <title>"+e+"</title>",'  <link rel="stylesheet" href="styles.css">',"</head>","<body>",'  <header class="top">','    <div class="top-inner">','      <a class="brand" href="#/">','        <span class="mark">B</span>','        <span class="brand-text"><strong>'+e+"</strong><small>\u0646\u0633\u062E\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0645\u0648\u0644\u0651\u062F\u0629 \u0645\u0646 Blueprint</small></span>","      </a>",'      <nav class="top-nav" id="top-nav"></nav>',"    </div>","  </header>","",'  <main id="app" class="wrap"></main>',"",'  <footer class="foot">\u0645\u0648\u0642\u0639 \u0633\u062A\u0627\u062A\u064A\u0643 \xB7 \u0643\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0628\u062A\u062A\u062D\u0641\u0638 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D (localStorage) \xB7 \u0645\u0646 \u063A\u064A\u0631 \u0633\u064A\u0631\u0641\u0631</footer>',"",'  <script src="data.js"><\/script>','  <script src="app.js"><\/script>',"</body>","</html>",""].join(`
`)}function le(t,e){return["# "+t.title,"","\u0645\u0648\u0642\u0639 \u0633\u062A\u0627\u062A\u064A\u0643 \u0645\u0648\u0644\u0651\u062F \u0645\u0646 Blueprint \u2014 \u0645\u0646 \u063A\u064A\u0631 \u0623\u064A \u0645\u0643\u062A\u0628\u0627\u062A \u062E\u0627\u0631\u062C\u064A\u0629 \u0648\u0645\u0646 \u063A\u064A\u0631 build.","","## \u0625\u0632\u0627\u064A \u062A\u0641\u062A\u062D\u0647","1. \u0641\u0643 \u0636\u063A\u0637 \u0627\u0644\u0640 ZIP.","2. \u062F\u0648\u0633 \u062F\u0628\u0644 \u0643\u0644\u064A\u0643 \u0639\u0644\u0649 `index.html` (\u0623\u0648 \u0627\u0641\u062A\u062D\u0647 \u0645\u0646 \u0627\u0644\u0645\u062A\u0635\u0641\u062D).","3. \u062E\u0644\u0627\u0635 \u2014 \u0645\u0641\u064A\u0634 npm \u0648\u0644\u0627 \u0633\u064A\u0631\u0641\u0631.","","## \u0627\u0644\u0645\u0644\u0641\u0627\u062A","- `index.html` \u2014 \u0647\u064A\u0643\u0644 \u0627\u0644\u0635\u0641\u062D\u0629 (header + main + footer).","- `styles.css` \u2014 \u0643\u0644 \u0627\u0644\u062A\u0635\u0645\u064A\u0645 (\u0641\u0627\u062A\u062D\u060C RTL\u060C \u0648\u0628\u064A\u062A\u0638\u0628\u0637 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644).","- `data.js` \u2014 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0634\u0631\u0648\u0639: \u0627\u0644\u0645\u0634\u0631\u0648\u0639\u060C \u0627\u0644\u0648\u062D\u062F\u0627\u062A\u060C \u0627\u0644\u0640 entities \u0648\u062D\u0642\u0648\u0644\u0647\u0627\u060C \u0648\u0627\u0644\u0640 endpoints.","- `app.js` \u2014 \u0627\u0644\u0631\u0627\u0648\u062A\u0631 \u0648\u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0648\u0627\u0644\u0643\u062A\u0627\u0628\u0629 \u0641\u064A localStorage \u0648\u0627\u0644\u0634\u0627\u0634\u0627\u062A \u0627\u0644\u0623\u0631\u0628\u0639\u0629.","","## \u0627\u0644\u0634\u0627\u0634\u0627\u062A","- \u0644\u0648\u062D\u0629 \u062A\u062D\u0643\u0645: \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0648\u0639\u062F\u062F \u0627\u0644\u0640 endpoints \u0644\u0643\u0644 module \u0648\u0639\u062F\u062F \u0633\u062C\u0644\u0627\u062A \u0643\u0644 entity.","- \u0642\u0627\u0626\u0645\u0629: \u062C\u062F\u0648\u0644 \u0628\u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u0640 entity.","- \u0625\u0636\u0627\u0641\u0629 / \u062A\u0639\u062F\u064A\u0644: \u0641\u0648\u0631\u0645 \u0628\u0623\u062F\u0627\u0629 \u0625\u062F\u062E\u0627\u0644 \u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0643\u0644 \u0646\u0648\u0639 \u062D\u0642\u0644.","- \u062A\u0641\u0627\u0635\u064A\u0644: \u0627\u0644\u0633\u062C\u0644 \u0648\u0639\u0644\u0627\u0642\u0627\u062A\u0647.","","## \u0625\u0636\u0627\u0641\u0629 \u0623\u0648 \u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A","\u0643\u0644 \u062D\u0627\u062C\u0629 \u0628\u062A\u062A\u062D\u0641\u0638 \u0641\u064A `localStorage` \u062A\u062D\u062A \u0645\u0641\u062A\u0627\u062D `bpsite:<\u0627\u0633\u0645 \u0627\u0644\u0645\u0634\u0631\u0648\u0639>:<\u0627\u0633\u0645 \u0627\u0644\u0640 entity>`.","\u0644\u0648 \u0639\u0627\u064A\u0632 \u062A\u0631\u062C\u0651\u0639 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0623\u0635\u0644\u064A\u0629\u060C \u0627\u0645\u0633\u062D \u0627\u0644\u0645\u0641\u062A\u0627\u062D \u062F\u0647 \u0645\u0646 \u0627\u0644\u0645\u062A\u0635\u0641\u062D (Application \u2192 Local Storage) \u0648\u0627\u0639\u0645\u0644 refresh.","","## \u0627\u0644\u0640 entities \u0641\u064A \u0627\u0644\u0646\u0633\u062E\u0629 \u062F\u064A",...e.map(n=>"- "+n.name+" ("+n.module+") \u2014 "+n.fields.length+" \u062D\u0642\u0644"),""].join(`
`)}function de(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var pe=`:root {
  --bg: #f5f7fb;
  --card: #ffffff;
  --border: #e2e8f2;
  --text: #101a2c;
  --muted: #5b6880;
  --accent: #6366f1;
  --accent-soft: #eef0ff;
  --danger: #b91c1c;
  --radius: 14px;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: "Segoe UI", Tahoma, "Noto Kufi Arabic", system-ui, sans-serif;
  font-size: 14px;
  line-height: 1.6;
}

a { color: inherit; text-decoration: none; }

.top { background: #fff; border-bottom: 1px solid var(--border); }

.top-inner {
  max-width: 1120px; margin: 0 auto; padding: 12px 18px;
  display: flex; align-items: center; justify-content: space-between;
  gap: 12px; flex-wrap: wrap;
}

.brand { display: flex; align-items: center; gap: 10px; }

.mark {
  width: 36px; height: 36px; border-radius: 10px;
  background: linear-gradient(135deg, #6366f1, #22d3ee);
  color: #08101f; font-weight: 900; display: grid; place-items: center;
}

.brand-text strong { display: block; font-size: 15px; }
.brand-text small { display: block; color: var(--muted); font-size: 11.5px; }

.top-nav { display: flex; gap: 6px; flex-wrap: wrap; }

.top-nav a {
  padding: 6px 11px; border-radius: 9px; font-size: 12.5px;
  color: var(--muted); border: 1px solid transparent;
}

.top-nav a:hover { background: var(--accent-soft); color: #4338ca; }
.top-nav a.on { background: var(--accent-soft); color: #4338ca; border-color: #c7d2fe; font-weight: 700; }

.wrap { max-width: 1120px; margin: 0 auto; padding: 22px 18px 60px; }

.page-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 16px; }
.page-head h1 { font-size: 20px; margin: 0 0 4px; }
.page-head p { margin: 0; color: var(--muted); font-size: 12.5px; }

.card { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px; }
.card + .card { margin-top: 14px; }
.card h2 { font-size: 14px; margin: 0 0 10px; }

.grid { display: grid; gap: 12px; }
.grid.kpis { grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }
.grid.cols { grid-template-columns: 1.4fr 1fr; }

.kpi { background: #fbfcff; border: 1px solid var(--border); border-radius: 12px; padding: 12px 14px; }
.kpi span { display: block; color: var(--muted); font-size: 11.5px; }
.kpi b { display: block; font-size: 24px; letter-spacing: -0.5px; }
.kpi small { color: var(--muted); font-size: 11px; }

.bars { display: grid; gap: 8px; }
.bar { display: grid; grid-template-columns: 130px 1fr 30px; gap: 10px; align-items: center; font-size: 12px; color: var(--muted); }
.bar-track { height: 8px; background: #eef1f7; border-radius: 999px; overflow: hidden; }
.bar-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #6366f1, #22d3ee); }
.bar b { color: var(--text); }

table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
th { text-align: right; color: var(--muted); font-size: 11px; font-weight: 600; padding: 8px 10px; border-bottom: 1px solid var(--border); background: #fbfcff; }
td { padding: 9px 10px; border-bottom: 1px solid #f2f5fa; }
tr:last-child td { border-bottom: none; }
.table-wrap { overflow-x: auto; }

.btn {
  display: inline-flex; align-items: center; gap: 6px;
  background: var(--accent); color: #fff; border: none; border-radius: 10px;
  padding: 8px 14px; font-size: 12.5px; font-family: inherit; font-weight: 600; cursor: pointer;
}
.btn.ghost { background: #fff; color: #4338ca; border: 1px solid var(--border); }
.btn.danger { background: #fff; color: var(--danger); border: 1px solid #f3d0d0; }
.btn.small { padding: 5px 10px; font-size: 11.5px; }
.btn-row { display: flex; gap: 8px; flex-wrap: wrap; }

.form { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 14px; }
.field { display: grid; gap: 5px; }
.field.wide { grid-column: 1 / -1; }
.field > span { font-size: 11.5px; font-weight: 600; }
.field > span i { color: var(--danger); font-style: normal; }
.field small { color: var(--muted); font-size: 10.5px; }
input, select, textarea {
  width: 100%; border: 1px solid var(--border); border-radius: 9px;
  padding: 8px 10px; font-size: 12.5px; font-family: inherit;
  color: var(--text); background: #fff;
}
textarea { min-height: 84px; resize: vertical; }
.actions { grid-column: 1 / -1; display: flex; gap: 8px; justify-content: flex-start; padding-top: 4px; }

.dl { display: grid; margin: 0; }
.dl > div { display: flex; justify-content: space-between; gap: 12px; padding: 8px 0; border-bottom: 1px solid #f2f5fa; font-size: 12.5px; }
.dl > div:last-child { border-bottom: none; }
.dl dt { color: var(--muted); }
.dl dd { margin: 0; font-weight: 600; }

.rel { display: flex; justify-content: space-between; gap: 10px; padding: 8px 0; border-bottom: 1px solid #f2f5fa; font-size: 12.5px; }
.rel:last-child { border-bottom: none; }
.rel b { color: var(--accent); }

.empty { text-align: center; color: var(--muted); padding: 28px 12px; font-size: 13px; }
.pill { display: inline-block; font-size: 11px; border: 1px solid var(--border); border-radius: 999px; padding: 2px 9px; color: var(--muted); }

.foot { border-top: 1px solid var(--border); background: #fff; color: var(--muted); font-size: 11.5px; text-align: center; padding: 14px; }

@media (max-width: 780px) {
  .grid.cols { grid-template-columns: 1fr; }
  .form { grid-template-columns: 1fr; }
  .bar { grid-template-columns: 92px 1fr 26px; }
  .page-head h1 { font-size: 18px; }
}
`,ce=`(function () {
  'use strict';

  var SITE = window.BLUEPRINT_SITE;
  var PREFIX = 'bpsite:' + (SITE.project.title || 'bp') + ':';
  var app = document.getElementById('app');
  var nav = document.getElementById('top-nav');

  function esc(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function storageKey(entity) {
    return PREFIX + entity;
  }

  function readRows(entity) {
    try {
      var raw = localStorage.getItem(storageKey(entity));
      return raw ? JSON.parse(raw) : [];
    } catch (error) {
      return [];
    }
  }

  function writeRows(entity, rows) {
    localStorage.setItem(storageKey(entity), JSON.stringify(rows));
  }

  function newId() {
    return 'r-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  }

  function findEntity(name) {
    for (var index = 0; index < SITE.entities.length; index++) {
      if (SITE.entities[index].name === name) {
        return SITE.entities[index];
      }
    }
    return null;
  }

  function findRow(entity, id) {
    var rows = readRows(entity.name);
    for (var index = 0; index < rows.length; index++) {
      if (rows[index].id === id) {
        return rows[index];
      }
    }
    return null;
  }

  function sampleValue(field, serial) {
    if (field.kind === 'number') { return serial * 7; }
    if (field.kind === 'bool') { return serial % 2 === 0; }
    if (field.kind === 'date') { return '2026-12-' + (10 + serial); }
    if (field.kind === 'datetime') { return '2026-12-' + (10 + serial) + 'T14:0' + (serial % 6); }
    if (field.kind === 'select') { return field.options.length ? field.options[serial % field.options.length] : '\u062D\u0627\u0644\u0629 ' + serial; }
    if (field.kind === 'textarea') { return '\u0648\u0635\u0641 \u062A\u062C\u0631\u064A\u0628\u064A \u0631\u0642\u0645 ' + serial + ' \u0644\u0640 ' + field.name; }
    var lower = field.name.toLowerCase();
    if (lower.indexOf('email') >= 0) { return 'user' + serial + '@example.com'; }
    if (lower.indexOf('phone') >= 0) { return '+20 100 000 0' + serial + '0'; }
    return field.name + ' ' + serial;
  }

  function seed() {
    for (var e = 0; e < SITE.entities.length; e++) {
      var entity = SITE.entities[e];
      if (localStorage.getItem(storageKey(entity.name))) {
        continue;
      }
      var rows = [];
      for (var index = 1; index <= 6; index++) {
        var row = { id: newId() };
        for (var f = 0; f < entity.fields.length; f++) {
          var field = entity.fields[f];
          if (field.isKey) { continue; }
          row[field.name] = sampleValue(field, index);
        }
        row.createdAt = '2026-12-' + (10 + index) + 'T10:00';
        rows.push(row);
      }
      writeRows(entity.name, rows);
    }
  }

  function displayFields(entity) {
    var list = [];
    for (var index = 0; index < entity.fields.length && list.length < 5; index++) {
      if (!entity.fields[index].isKey) {
        list.push(entity.fields[index]);
      }
    }
    return list;
  }

  function renderNav(active) {
    var html = '<a href="#/" class="' + (active === 'dashboard' ? 'on' : '') + '">\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645</a>';
    for (var index = 0; index < SITE.entities.length; index++) {
      var entity = SITE.entities[index];
      html += '<a href="#/' + encodeURIComponent(entity.name) + '" class="' + (active === entity.name ? 'on' : '') + '">' + esc(entity.name) + '</a>';
    }
    nav.innerHTML = html;
  }

  function go(path) {
    location.hash = '#/' + path;
  }

  function parseRoute() {
    var raw = location.hash.replace(/^#\\/?/, '');
    return raw.split('/').filter(function (part) { return part.length > 0; }).map(decodeURIComponent);
  }

  function render() {
    var parts = parseRoute();
    if (parts.length === 0) {
      renderNav('dashboard');
      app.innerHTML = viewDashboard();
      return;
    }
    var entity = findEntity(parts[0]);
    if (!entity) {
      renderNav('');
      app.innerHTML = '<div class="card"><div class="empty">\u0627\u0644\u0635\u0641\u062D\u0629 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F\u0629. <a href="#/">\u0627\u0631\u062C\u0639 \u0644\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645</a></div></div>';
      return;
    }
    renderNav(entity.name);
    if (parts.length === 1) {
      app.innerHTML = viewList(entity);
      return;
    }
    if (parts[1] === 'new') {
      app.innerHTML = viewForm(entity, null);
      bindForm(entity, null);
      return;
    }
    if (parts[1] === 'edit') {
      var editing = findRow(entity, parts[2]);
      if (!editing) {
        app.innerHTML = '<div class="card"><div class="empty">\u0627\u0644\u0633\u062C\u0644 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F. <a href="#/' + encodeURIComponent(entity.name) + '">\u0627\u0631\u062C\u0639 \u0644\u0644\u0642\u0627\u0626\u0645\u0629</a></div></div>';
        return;
      }
      app.innerHTML = viewForm(entity, editing);
      bindForm(entity, editing);
      return;
    }
    app.innerHTML = viewDetails(entity, parts[1]);
    bindDelete(entity, parts[1]);
  }

  function kpi(label, value, hint) {
    return '<div class="kpi"><span>' + label + '</span><b>' + value + '</b><small>' + hint + '</small></div>';
  }

  function viewDashboard() {
    var totalRecords = 0;
    for (var index = 0; index < SITE.entities.length; index++) {
      totalRecords += readRows(SITE.entities[index].name).length;
    }
    var counts = {};
    for (var e = 0; e < SITE.project.endpoints.length; e++) {
      var moduleName = SITE.project.endpoints[e].module;
      counts[moduleName] = (counts[moduleName] || 0) + 1;
    }
    var max = 1;
    var keys = Object.keys(counts);
    for (var k = 0; k < keys.length; k++) {
      if (counts[keys[k]] > max) { max = counts[keys[k]]; }
    }
    keys.sort(function (a, b) { return counts[b] - counts[a]; });
    var bars = '';
    for (var b = 0; b < keys.length; b++) {
      var width = Math.round((counts[keys[b]] / max) * 100);
      bars += '<div class="bar"><span>' + esc(keys[b]) + '</span><div class="bar-track"><div class="bar-fill" style="width:' + width + '%"></div></div><b>' + counts[keys[b]] + '</b></div>';
    }

    var entityRows = '';
    for (var r = 0; r < SITE.entities.length; r++) {
      var entity = SITE.entities[r];
      entityRows += '<tr><td><a href="#/' + encodeURIComponent(entity.name) + '">' + esc(entity.name) + '</a></td><td>' + esc(entity.module) + '</td><td>' + readRows(entity.name).length + '</td><td>' + entity.fields.length + '</td></tr>';
    }

    return '' +
      '<div class="page-head"><div><h1>\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645</h1><p>' + esc(SITE.project.description) + '</p></div>' +
      '<span class="pill">' + esc(SITE.project.scale) + ' \xB7 ' + SITE.project.weeks + ' \u0623\u0633\u0627\u0628\u064A\u0639</span></div>' +
      '<div class="grid kpis">' +
        kpi('Modules', SITE.project.summary.moduleCount, '\u0648\u062D\u062F\u0629') +
        kpi('Entities', SITE.project.summary.entityCount, '\u062C\u062F\u0648\u0644') +
        kpi('Endpoints', SITE.project.summary.endpointCount, 'endpoint') +
        kpi('Records', totalRecords, '\u0633\u062C\u0644 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D') +
      '</div>' +
      '<div class="card"><h2>API Endpoints \u0644\u0643\u0644 module</h2><div class="bars">' + bars + '</div></div>' +
      '<div class="card"><h2>\u0627\u0644\u0640 entities</h2><div class="table-wrap"><table><thead><tr><th>Entity</th><th>Module</th><th>\u0633\u062C\u0644\u0627\u062A</th><th>\u062D\u0642\u0648\u0644</th></tr></thead><tbody>' + entityRows + '</tbody></table></div></div>';
  }

  function cellValue(field, row) {
    var value = row[field.name];
    if (field.kind === 'bool') {
      return value ? '\u0646\u0639\u0645' : '\u0644\u0627';
    }
    if (value === undefined || value === null || value === '') {
      return '\u2014';
    }
    return esc(String(value).replace('T', ' '));
  }

  function viewList(entity) {
    var fields = displayFields(entity);
    var rows = readRows(entity.name);
    var head = '';
    for (var f = 0; f < fields.length; f++) {
      head += '<th>' + esc(fields[f].name) + '</th>';
    }
    var body = '';
    for (var r = 0; r < rows.length; r++) {
      body += '<tr>';
      for (var c = 0; c < fields.length; c++) {
        body += '<td>' + cellValue(fields[c], rows[r]) + '</td>';
      }
      body += '<td><div class="btn-row"><a class="btn ghost small" href="#/' + encodeURIComponent(entity.name) + '/' + rows[r].id + '">\u062A\u0641\u0627\u0635\u064A\u0644</a>' +
        '<a class="btn ghost small" href="#/' + encodeURIComponent(entity.name) + '/edit/' + rows[r].id + '">\u062A\u0639\u062F\u064A\u0644</a></div></td>';
      body += '</tr>';
    }
    if (rows.length === 0) {
      body = '<tr><td colspan="' + (fields.length + 1) + '"><div class="empty">\u0645\u0641\u064A\u0634 \u0633\u062C\u0644\u0627\u062A \u0644\u0633\u0647. \u0627\u0628\u062F\u0623 \u0628\u0625\u0636\u0627\u0641\u0629 \u0648\u0627\u062D\u062F.</div></td></tr>';
    }

    return '' +
      '<div class="page-head"><div><h1>' + esc(entity.name) + '</h1><p>' + esc(entity.description) + '</p></div>' +
      '<a class="btn" href="#/' + encodeURIComponent(entity.name) + '/new">+ \u0625\u0636\u0627\u0641\u0629</a></div>' +
      '<div class="card"><div class="table-wrap"><table><thead><tr>' + head + '<th></th></tr></thead><tbody>' + body + '</tbody></table></div></div>';
  }

  function inputFor(field, value) {
    var id = 'f-' + field.name;
    var common = 'id="' + id + '" name="' + esc(field.name) + '"';
    if (field.kind === 'textarea') {
      return '<textarea ' + common + '>' + esc(value) + '</textarea>';
    }
    if (field.kind === 'bool') {
      return '<select ' + common + '><option value="true"' + (value ? ' selected' : '') + '>\u0646\u0639\u0645</option><option value="false"' + (value ? '' : ' selected') + '>\u0644\u0627</option></select>';
    }
    if (field.kind === 'select') {
      var options = field.options.length ? field.options : ['\u0627\u0641\u062A\u0631\u0627\u0636\u064A'];
      var html = '<select ' + common + '>';
      for (var index = 0; index < options.length; index++) {
        html += '<option value="' + esc(options[index]) + '"' + (String(value) === options[index] ? ' selected' : '') + '>' + esc(options[index]) + '</option>';
      }
      return html + '</select>';
    }
    if (field.kind === 'date') {
      return '<input type="date" ' + common + ' value="' + esc(String(value || '').slice(0, 10)) + '">';
    }
    if (field.kind === 'datetime') {
      return '<input type="datetime-local" ' + common + ' value="' + esc(String(value || '').slice(0, 16)) + '">';
    }
    if (field.kind === 'number') {
      return '<input type="number" ' + common + ' value="' + esc(value) + '">';
    }
    return '<input type="text" ' + common + ' value="' + esc(value) + '">';
  }

  function viewForm(entity, row) {
    var html = '';
    for (var index = 0; index < entity.fields.length; index++) {
      var field = entity.fields[index];
      if (field.isKey) {
        continue;
      }
      var value = row ? row[field.name] : '';
      html += '<label class="field' + (field.kind === 'textarea' ? ' wide' : '') + '">' +
        '<span>' + esc(field.name) + (field.required ? '<i>*</i>' : '') + '</span>' +
        inputFor(field, value) +
        '<small>' + field.kind + '</small>' +
        '</label>';
    }
    var heading = row ? '\u062A\u0639\u062F\u064A\u0644 ' + esc(entity.name) : esc(entity.name) + ' \u062C\u062F\u064A\u062F';
    return '' +
      '<div class="page-head"><div><h1>' + heading + '</h1><p>' + esc(entity.description) + '</p></div>' +
      '<a class="btn ghost" href="#/' + encodeURIComponent(entity.name) + '">\u0631\u062C\u0648\u0639</a></div>' +
      '<div class="card"><form class="form" id="entity-form">' + html +
      '<div class="actions"><button type="submit" class="btn">\u062D\u0641\u0638</button>' +
      '<a class="btn ghost" href="#/' + encodeURIComponent(entity.name) + '">\u0625\u0644\u063A\u0627\u0621</a></div>' +
      '</form></div>';
  }

  function bindForm(entity, row) {
    var form = document.getElementById('entity-form');
    if (!form) {
      return;
    }
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var rows = readRows(entity.name);
      var target = row;
      if (!target) {
        target = { id: newId(), createdAt: new Date().toISOString() };
        rows.unshift(target);
      }
      for (var index = 0; index < entity.fields.length; index++) {
        var field = entity.fields[index];
        if (field.isKey) { continue; }
        var input = form.querySelector('[name="' + field.name + '"]');
        if (!input) { continue; }
        if (field.kind === 'bool') {
          target[field.name] = input.value === 'true';
        } else if (field.kind === 'number') {
          target[field.name] = input.value === '' ? null : Number(input.value);
        } else {
          target[field.name] = input.value;
        }
      }
      writeRows(entity.name, rows);
      go(encodeURIComponent(entity.name) + '/' + target.id);
    });
  }

  function viewDetails(entity, id) {
    var row = findRow(entity, id);
    if (!row) {
      return '<div class="card"><div class="empty">\u0627\u0644\u0633\u062C\u0644 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F. <a href="#/' + encodeURIComponent(entity.name) + '">\u0627\u0631\u062C\u0639 \u0644\u0644\u0642\u0627\u0626\u0645\u0629</a></div></div>';
    }
    var dl = '';
    for (var f = 0; f < entity.fields.length; f++) {
      dl += '<div><dt>' + esc(entity.fields[f].name) + '</dt><dd>' + cellValue(entity.fields[f], row) + '</dd></div>';
    }
    var relations = '';
    for (var r = 0; r < entity.relations.length; r++) {
      relations += '<div class="rel"><span>' + esc(entity.relations[r].target) + '</span><span><b>' + (r + 1) + '</b> \xB7 ' + esc(entity.relations[r].kind) + '</span></div>';
    }
    if (!relations) {
      relations = '<div class="empty">\u0627\u0644\u0640 entity \u062F\u064A \u0645\u0634 \u0645\u0631\u0628\u0648\u0637\u0629 \u0628\u062D\u0627\u062C\u0629.</div>';
    }
    return '' +
      '<div class="page-head"><div><h1>' + esc(entity.name) + '</h1><p>' + esc(entity.description) + '</p></div>' +
      '<div class="btn-row"><a class="btn ghost" href="#/' + encodeURIComponent(entity.name) + '">\u0631\u062C\u0648\u0639</a>' +
      '<a class="btn" href="#/' + encodeURIComponent(entity.name) + '/edit/' + row.id + '">\u062A\u0639\u062F\u064A\u0644</a>' +
      '<button type="button" class="btn danger" id="delete-row">\u062D\u0630\u0641</button></div></div>' +
      '<div class="grid cols"><div class="card"><h2>\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A</h2><dl class="dl">' + dl + '</dl></div>' +
      '<div class="card"><h2>\u0627\u0644\u0639\u0644\u0627\u0642\u0627\u062A</h2>' + relations + '</div></div>';
  }

  function bindDelete(entity, id) {
    var button = document.getElementById('delete-row');
    if (!button) {
      return;
    }
    button.addEventListener('click', function () {
      var remaining = readRows(entity.name).filter(function (item) { return item.id !== id; });
      writeRows(entity.name, remaining);
      go(encodeURIComponent(entity.name));
    });
  }

  seed();
  render();
  window.addEventListener('hashchange', render);
})();
`;function M(t){return t instanceof Error?`${t.name}: ${t.message}`:String(t)}var me="BPGEN:";var fe=[{module:"pdfjs/pdf.min.mjs",worker:"pdfjs/pdf.worker.min.mjs",name:"pdf.js"},{module:"pdfjs/pdf.legacy.min.mjs",worker:"pdfjs/pdf.worker.legacy.min.mjs",name:"pdf.js legacy"}],I=null;function ge(){return I||(I=E(this,null,function*(){let t=document.baseURI.replace(/[^/]*$/,""),e=[],n=[];for(let r of fe)try{let i=yield import(t+r.module);i.GlobalWorkerOptions.workerSrc=t+r.worker,e.push({module:i,name:r.name})}catch(i){n.push(`${r.name}: ${M(i)}`)}return{readers:e,failures:n}}),I.then(t=>{t.readers.length===0&&(I=null)})),I}function xe(t){let e=new Map,n=t.split(me);for(let r=1;r<n.length;r++){let i=/^(\d{4}):([A-Za-z0-9+/=]+)/.exec(n[r]);if(!i)continue;let l=Number(i[1]);e.has(l)||e.set(l,i[2])}return e}function he(t){let e=/BPGEN:TOTAL:(\d{4})/.exec(t);return e?Number(e[1]):null}function ve(t,e=null){if(t.size===0)return[];let n=e??0;for(let i of t.keys())i>n&&(n=i);let r=[];for(let i=1;i<=n;i++)t.has(i)||r.push(i);return r}function ee(t){return String(t).padStart(4,"0")}function be(t){return E(this,null,function*(){let e=atob(t),n=new Uint8Array(e.length);for(let r=0;r<e.length;r++)n[r]=e.charCodeAt(r);return new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).text()})}function te(t){return E(this,null,function*(){let e=(d,f)=>({blueprint:null,chunkCount:0,pages:0,status:d,missing:[],textItems:0,detail:f}),{readers:n,failures:r}=yield ge();if(n.length===0)return e("reader",r.join(" | "));let i=new Uint8Array(yield t.arrayBuffer()),l=[],u=null;for(let d of n){for(let f of[{data:i},{data:i,isEvalSupported:!1,useSystemFonts:!0}])try{u=yield d.module.getDocument(f).promise;break}catch(w){l.push(`${d.name}: ${M(w)}`)}if(u)break}if(!u)return e("error",`\u0641\u062A\u062D \u0627\u0644\u0645\u0644\u0641: ${l[0]}${l.length>1?` (${l.length} \u0645\u062D\u0627\u0648\u0644\u0627\u062A)`:""}`);let _="",m=0;try{for(let d=1;d<=u.numPages;d++){let w=yield(yield u.getPage(d)).getTextContent();for(let g of w.items)g.str&&(_+=g.str,m++)}}catch(d){return F(R({},e("error",`\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0646\u0635: ${M(d)}`)),{pages:u.numPages,textItems:m})}let h=xe(_);if(h.size===0)return F(R({},e("none")),{pages:u.numPages,textItems:m});let T=he(_),U=ve(h,T);if(U.length>0)return{blueprint:null,chunkCount:h.size,pages:u.numPages,status:"incomplete",missing:U,textItems:m};let v=[...h.keys()].sort((d,f)=>d-f).map(d=>h.get(d)).join("");try{let d=yield be(v),f=JSON.parse(d);return!f||!Array.isArray(f.entities)||f.entities.length===0?{blueprint:null,chunkCount:h.size,pages:u.numPages,status:"corrupt",missing:[],textItems:m,detail:"\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0645\u0641\u0643\u0648\u0643\u0629 \u0628\u0633 \u0645\u0641\u064A\u0647\u0627\u0634 entities"}:{blueprint:f,chunkCount:h.size,pages:u.numPages,status:"ok",missing:[],textItems:m}}catch(d){return{blueprint:null,chunkCount:h.size,pages:u.numPages,status:"corrupt",missing:[],textItems:m,detail:M(d)}}})}var ye=(()=>{let t=new Uint32Array(256);for(let e=0;e<256;e++){let n=e;for(let r=0;r<8;r++)n=n&1?3988292384^n>>>1:n>>>1;t[e]=n>>>0}return t})();function we(t){let e=4294967295;for(let n=0;n<t.length;n++)e=ye[(e^t[n])&255]^e>>>8;return(e^4294967295)>>>0}function ke(t){let e=(t.getHours()&31)<<11|(t.getMinutes()&63)<<5|t.getSeconds()/2&31,n=(t.getFullYear()-1980&127)<<9|(t.getMonth()+1&15)<<5|t.getDate()&31;return{time:e,date:n}}function ne(t){let e=new TextEncoder,n=ke(new Date),r=[],i=[],l=0;for(let y of t){let v=e.encode(y.name),d=e.encode(y.content),f=we(d),w=new Uint8Array(30+v.length),g=new DataView(w.buffer);g.setUint32(0,67324752,!0),g.setUint16(4,20,!0),g.setUint16(6,2048,!0),g.setUint16(8,0,!0),g.setUint16(10,n.time,!0),g.setUint16(12,n.date,!0),g.setUint32(14,f,!0),g.setUint32(18,d.length,!0),g.setUint32(22,d.length,!0),g.setUint16(26,v.length,!0),g.setUint16(28,0,!0),w.set(v,30),r.push(w,d);let O=new Uint8Array(46+v.length),c=new DataView(O.buffer);c.setUint32(0,33639248,!0),c.setUint16(4,20,!0),c.setUint16(6,20,!0),c.setUint16(8,2048,!0),c.setUint16(10,0,!0),c.setUint16(12,n.time,!0),c.setUint16(14,n.date,!0),c.setUint32(16,f,!0),c.setUint32(20,d.length,!0),c.setUint32(24,d.length,!0),c.setUint16(28,v.length,!0),c.setUint16(30,0,!0),c.setUint16(32,0,!0),c.setUint16(34,0,!0),c.setUint16(36,0,!0),c.setUint32(38,0,!0),c.setUint32(42,l,!0),O.set(v,46),i.push(O),l+=w.length+d.length}let u=i.reduce((y,v)=>y+v.length,0),_=new Uint8Array(22),m=new DataView(_.buffer);m.setUint32(0,101010256,!0),m.setUint16(4,0,!0),m.setUint16(6,0,!0),m.setUint16(8,t.length,!0),m.setUint16(10,t.length,!0),m.setUint32(12,u,!0),m.setUint32(16,l,!0),m.setUint16(20,0,!0);let h=l+u+_.length,T=new Uint8Array(h),U=0;for(let y of[...r,...i,_])T.set(y,U),U+=y.length;return T}var ie=(t,e)=>e.name;function Pe(t,e){if(t&1&&(o(0,"p",9),s(1),a()),t&2){let n=C();p(),x(n.error())}}function Ce(t,e){if(t&1&&(o(0,"p",10),s(1),a()),t&2){let n=C();p(),x(n.detail())}}function _e(t,e){t&1&&(o(0,"p",11),s(1,"\u0628\u0642\u0631\u0627 \u0627\u0644\u0645\u0644\u0641\u2026 \u0644\u062D\u0638\u0629"),a())}function Se(t,e){if(t&1&&(o(0,"p",11),s(1),a()),t&2){let n=C();p(),x(n.notice())}}function Ee(t,e){if(t&1&&(o(0,"li")(1,"span"),s(2),a(),o(3,"small"),s(4),a()()),t&2){let n=e.$implicit;p(2),x(n.name),p(2),J("",n.properties.length," \u062D\u0642\u0644")}}function Ae(t,e){if(t&1&&(o(0,"li")(1,"b"),s(2),a(),o(3,"span"),s(4),a()()),t&2){let n=e.$implicit,r=C(2);p(2),x(n.name),p(2),x(r.sizeOf(n))}}function Ue(t,e){t&1&&K(0,"iframe",24),t&2&&V("src",e,$)}function Ie(t,e){if(t&1){let n=B();o(0,"section",13)(1,"div",14)(2,"div")(3,"span",15),s(4,"\u062A\u0645 \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0645\u0644\u0641"),a(),o(5,"h2"),s(6),a(),o(7,"p",7),s(8),a()(),o(9,"div",16)(10,"button",17),A("click",function(){k(n);let i=C();return P(i.clear())}),s(11,"\u0645\u0644\u0641 \u062A\u0627\u0646\u064A"),a(),o(12,"button",8),A("click",function(){k(n);let i=C();return P(i.downloadZip())}),s(13,"\u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0645\u0648\u0642\u0639 (ZIP)"),a()()(),o(14,"div",18)(15,"div")(16,"b"),s(17),a(),o(18,"span"),s(19,"Modules"),a()(),o(20,"div")(21,"b"),s(22),a(),o(23,"span"),s(24,"Entities"),a()(),o(25,"div")(26,"b"),s(27),a(),o(28,"span"),s(29,"Endpoints"),a()(),o(30,"div")(31,"b"),s(32),a(),o(33,"span"),s(34,"Files"),a()()(),o(35,"div",19)(36,"div")(37,"h3"),s(38,"\u0627\u0644\u0640 entities \u0627\u0644\u0644\u064A \u0647\u062A\u062A\u0648\u0644\u0651\u062F"),a(),o(39,"ul",20),D(40,Ee,5,2,"li",null,ie),a()(),o(42,"div")(43,"h3"),s(44,"\u0627\u0644\u0645\u0644\u0641\u0627\u062A \u062C\u0648\u0647 \u0627\u0644\u0640 ZIP"),a(),o(45,"ul",21),D(46,Ae,5,2,"li",null,ie),a()()()(),o(48,"section",22)(49,"div",23)(50,"h3"),s(51,"\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0645\u0648\u0642\u0639"),a(),o(52,"span",7),s(53,"\u062F\u064A \u0646\u0641\u0633 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0644\u064A \u0647\u062A\u0646\u0632\u0644 \u2014 \u0628\u062A\u0641\u062A\u062D \u0628\u0627\u0644\u062F\u0628\u0644 \u0643\u0644\u064A\u0643 \u0645\u0646 \u063A\u064A\u0631 \u0633\u064A\u0631\u0641\u0631"),a()(),z(54,Ue,1,1,"iframe",24),a()}if(t&2){let n,r=e,i=C();p(6),x(r.title),p(2),x(r.description),p(9),x(r.summary.moduleCount),p(5),x(r.summary.entityCount),p(5),x(r.summary.endpointCount),p(5),x(i.files().length),p(8),j(r.entities),p(6),j(i.files()),p(8),S((n=i.previewUrl())?54:-1,n)}}function Te(t,e){t&1&&(o(0,"section",12)(1,"h3"),s(2,"\u0625\u0632\u0627\u064A \u062A\u0637\u0644\u0639\u064A \u0627\u0644\u062A\u0642\u0631\u064A\u0631 \u0645\u0646 Blueprint\u061F"),a(),o(3,"ol")(4,"li"),s(5,"\u0627\u0641\u062A\u062D\u064A \u0627\u0644\u0640 blueprint \u0627\u0644\u0644\u064A \u0639\u0627\u064A\u0632\u0629 \u062A\u062D\u0648\u0651\u0644\u064A\u0647\u0627 \u0644\u0645\u0648\u0642\u0639."),a(),o(6,"li"),s(7,"\u062F\u0648\u0633\u064A "),o(8,"b"),s(9,"\u062A\u062D\u0645\u064A\u0644 PDF"),a(),s(10," \u2014 \u0627\u0644\u0645\u0644\u0641 \u062F\u0647 \u0641\u064A\u0647 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u062C\u0648\u0627\u0647 (\u0645\u062E\u0641\u064A\u0629 \u0641\u064A \u0627\u0644\u062A\u0642\u0631\u064A\u0631)."),a(),o(11,"li"),s(12,"\u0627\u0631\u0641\u0639\u064A \u0627\u0644\u0640 PDF \u0647\u0646\u0627\u060C \u0648\u0627\u0644\u0623\u062F\u0627\u0629 \u062A\u0642\u0631\u0627 \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0648\u0627\u0644\u0640 modules \u0648\u0627\u0644\u0640 entities \u0648\u062D\u0642\u0648\u0644\u0647\u0627 \u0648\u0627\u0644\u0640 endpoints."),a()(),o(13,"p",7),s(14,"\u0644\u0648 \u0627\u0644\u062A\u0642\u0631\u064A\u0631 \u0642\u062F\u064A\u0645 \u0648\u0645\u0641\u064A\u0647\u0648\u0634 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A\u060C \u0648\u0644\u0651\u062F\u064A \u062A\u0642\u0631\u064A\u0631 \u062C\u062F\u064A\u062F \u0645\u0646 Blueprint. \u0648\u0644\u0648 \u0639\u0646\u062F\u0643 \u0645\u0644\u0641 JSON \u0645\u0646 Blueprint\u060C \u064A\u0646\u0641\u0639 \u062A\u0631\u0641\u0639\u064A\u0647 \u0628\u062F\u0644 \u0627\u0644\u0640 PDF."),a()())}var re=class t{blueprint=b(null);files=b([]);previewUrl=b(null);error=b(null);detail=b(null);notice=b(null);dragging=b(!1);loading=b(!1);sanitizer=L(W);previewBlobUrl=null;zipName=q(()=>{let e=this.blueprint();return e?X(e)+".zip":"blueprint-site.zip"});sizeOf(e){let n=new TextEncoder().encode(e.content).length;return n>1024?`${Math.round(n/1024)} KB`:`${n} B`}onDragOver(e){e.preventDefault(),this.dragging.set(!0)}onDrop(e){e.preventDefault(),this.dragging.set(!1);let n=e.dataTransfer?.files;n&&n.length>0&&this.handleFiles(Array.from(n))}onPick(e){let n=e.target;n.files&&n.files.length>0&&(this.handleFiles(Array.from(n.files)),n.value="")}clear(){this.disposePreview(),this.blueprint.set(null),this.files.set([]),this.error.set(null),this.notice.set(null)}downloadZip(){if(!this.blueprint())return;let e=ne(this.files().map(l=>({name:l.name,content:l.content}))),n=new Blob([e],{type:"application/zip"}),r=URL.createObjectURL(n),i=window.document.createElement("a");i.href=r,i.download=this.zipName(),i.style.display="none",window.document.body.appendChild(i),i.click(),window.setTimeout(()=>{i.remove(),URL.revokeObjectURL(r)},4e3)}setPreview(e){this.disposePreview();let n=new Blob([Q(e)],{type:"text/html;charset=utf-8"});this.previewBlobUrl=URL.createObjectURL(n),this.previewUrl.set(this.sanitizer.bypassSecurityTrustResourceUrl(this.previewBlobUrl))}disposePreview(){this.previewUrl.set(null),this.previewBlobUrl&&(URL.revokeObjectURL(this.previewBlobUrl),this.previewBlobUrl=null)}handleFiles(e){return E(this,null,function*(){this.error.set(null),this.detail.set(null),this.notice.set(null);let n=e.find(i=>i.name.toLowerCase().endsWith(".pdf")),r=e.find(i=>i.name.toLowerCase().endsWith(".json"));if(!n&&!r){this.error.set("\u0627\u0644\u0645\u0644\u0641 \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 \u062A\u0642\u0631\u064A\u0631 PDF \u0637\u0627\u0644\u0639 \u0645\u0646 Blueprint\u060C \u0623\u0648 \u0645\u0644\u0641 JSON.");return}if(n){this.loading.set(!0);try{let i=yield te(n);if(i.status==="incomplete"){let l=i.missing.slice(0,12).map(ee).join(", "),u=i.missing.length>12?` \u2026 (${i.missing.length} \u0634\u0631\u064A\u062D\u0629 \u0646\u0627\u0642\u0635\u0629)`:"";this.error.set(`\u0627\u0644\u0645\u0644\u0641 \u0646\u0627\u0642\u0635 \u0634\u0631\u0627\u0626\u062D (\u0646\u0627\u0642\u0635: ${l}${u}) \u2014 \u0648\u0644\u0651\u062F\u064A \u0627\u0644\u062A\u0642\u0631\u064A\u0631 \u062A\u0627\u0646\u064A \u0645\u0646 Blueprint.`);return}if(i.status==="corrupt"){this.error.set("\u0627\u0644\u0634\u0631\u0627\u0626\u062D \u0627\u062A\u0642\u0631\u0623\u062A \u0628\u0633 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0645\u0634 \u0643\u0627\u0645\u0644\u0629 \u2014 \u0648\u0644\u0651\u062F\u064A \u0627\u0644\u062A\u0642\u0631\u064A\u0631 \u062A\u0627\u0646\u064A \u0645\u0646 Blueprint."),this.detail.set(i.detail??null);return}if(i.status==="reader"){this.error.set("\u0645\u0634 \u0642\u0627\u062F\u0631 \u0623\u062D\u0645\u0651\u0644 \u0642\u0627\u0631\u0626 \u0627\u0644\u0640 PDF \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u062F\u0647. \u062C\u0631\u0651\u0628\u064A \u062A\u0641\u062A\u062D\u064A \u0627\u0644\u0644\u064A\u0646\u0643 \u0641\u064A \u0643\u0631\u0648\u0645 \u0623\u0648 \u062A\u062D\u062F\u0651\u062B\u064A\u0647 \u0648\u062C\u0631\u0651\u0628\u064A \u062A\u0627\u0646\u064A."),this.detail.set(i.detail??null);return}if(i.status==="error"){this.error.set("\u0645\u0634 \u0642\u0627\u062F\u0631 \u0623\u0642\u0631\u0627 \u0627\u0644\u0640 PDF \u062F\u0647. \u062C\u0631\u0651\u0628\u064A \u062A\u0642\u0631\u064A\u0631 \u062A\u0627\u0646\u064A \u0637\u0627\u0644\u0639 \u0645\u0646 Blueprint."),this.detail.set(i.detail??null);return}if(i.status==="none"||!i.blueprint){this.error.set(`\u0627\u0644\u0645\u0644\u0641 \u0645\u0642\u0631\u0648\u0621 \u0628\u0633 \u0645\u0641\u064A\u0647\u0648\u0634 \u0628\u064A\u0627\u0646\u0627\u062A (\u0635\u0641\u062D\u0627\u062A: ${i.pages}\u060C \u0639\u062F\u062F \u0627\u0644\u0646\u0635\u0648\u0635: ${i.textItems}). \u0648\u0644\u0651\u062F\u064A \u062A\u0642\u0631\u064A\u0631 \u062C\u062F\u064A\u062F \u0645\u0646 Blueprint.`);return}this.apply(i.blueprint,`\u0627\u062A\u0642\u0631\u0623 \u0645\u0646 \u0627\u0644\u0640 PDF (${i.pages} \u0635\u0641\u062D\u0629\u060C ${i.chunkCount} \u0634\u0631\u064A\u062D\u0629 \u0628\u064A\u0627\u0646\u0627\u062A)`)}catch(i){this.error.set("\u0645\u0634 \u0642\u0627\u062F\u0631 \u0623\u0642\u0631\u0627 \u0627\u0644\u0640 PDF \u062F\u0647. \u062C\u0631\u0651\u0628\u064A \u062A\u0642\u0631\u064A\u0631 \u062A\u0627\u0646\u064A \u0637\u0627\u0644\u0639 \u0645\u0646 Blueprint."),this.detail.set(i instanceof Error?`${i.name}: ${i.message}`:String(i))}finally{this.loading.set(!1)}return}try{let i=yield r.text(),l=JSON.parse(i),u="blueprint"in l?l.blueprint:l;if(!u||!Array.isArray(u.entities)||u.entities.length===0){this.error.set("\u0627\u0644\u0645\u0644\u0641 \u062F\u0647 \u0645\u0634 blueprint \u0643\u0627\u0645\u0644 \u2014 \u0645\u0641\u064A\u0634 entities \u062C\u0648\u0627\u0647.");return}this.apply(u,"\u0627\u062A\u0642\u0631\u0623 \u0645\u0646 \u0645\u0644\u0641 JSON")}catch{this.error.set("\u0645\u0634 \u0642\u0627\u062F\u0631 \u0623\u0642\u0631\u0623 \u0627\u0644\u0645\u0644\u0641. \u0627\u062A\u0623\u0643\u062F\u064A \u0625\u0646\u0647 JSON \u0635\u0627\u0644\u062D \u0637\u0627\u0644\u0639 \u0645\u0646 Blueprint.")}})}apply(e,n){let r=Y(e);this.blueprint.set(e),this.files.set(r),this.setPreview(r),this.notice.set(`${n} \u2014 ${e.entities.length} entities \u0648${e.summary.endpointCount} endpoints.`)}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=N({type:t,selectors:[["app-generator-page"]],standalone:!0,features:[Z],decls:24,vars:7,consts:[["fileInput",""],[1,"wrap"],[1,"gen-head"],[1,"card","drop",3,"dragover","dragleave","drop"],["type","file","accept",".json,.pdf,application/json,application/pdf","multiple","","hidden","",3,"change"],[1,"drop-inner"],[1,"drop-mark"],[1,"muted"],["type","button",1,"btn",3,"click"],[1,"notice","bad"],[1,"err-detail"],[1,"notice"],[1,"card","hint"],[1,"card","summary"],[1,"summary-head"],[1,"kicker"],[1,"summary-actions"],["type","button",1,"btn","ghost",3,"click"],[1,"stats"],[1,"cols"],[1,"chips"],[1,"files"],[1,"card","preview"],[1,"preview-head"],["title","\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0645\u0648\u0644\u0651\u062F",1,"preview-frame",3,"src"]],template:function(n,r){if(n&1){let i=B();o(0,"div",1)(1,"div",2)(2,"h1"),s(3,"Generator"),a(),o(4,"p"),s(5," \u0627\u0631\u0641\u0639\u064A \u0645\u0644\u0641 \u0627\u0644\u0640 blueprint \u0627\u0644\u0644\u064A \u0637\u0627\u0644\u0639 \u0645\u0646 Blueprint\u060C \u0648\u0627\u0644\u0623\u062F\u0627\u0629 \u062A\u0648\u0644\u0651\u062F \u0645\u0648\u0642\u0639 \u0633\u062A\u0627\u062A\u064A\u0643 \u0634\u063A\u0627\u0644 \u0644\u0644\u0641\u0643\u0631\u0629: \u0644\u0648\u062D\u0629 \u062A\u062D\u0643\u0645\u060C \u0648\u0634\u0627\u0634\u0629 \u0644\u0643\u0644 entity (\u0642\u0627\u0626\u0645\u0629 / \u0625\u0636\u0627\u0641\u0629 / \u062A\u0639\u062F\u064A\u0644 / \u062A\u0641\u0627\u0635\u064A\u0644) \u0628\u0628\u064A\u0627\u0646\u0627\u062A\u0647\u0627 \u0648\u062D\u0642\u0648\u0644\u0647\u0627. "),a()(),o(6,"section",3),A("dragover",function(u){return k(i),P(r.onDragOver(u))})("dragleave",function(){return k(i),P(r.dragging.set(!1))})("drop",function(u){return k(i),P(r.onDrop(u))}),o(7,"input",4,0),A("change",function(u){return k(i),P(r.onPick(u))}),a(),o(9,"div",5)(10,"span",6),s(11,"\u2B06"),a(),o(12,"strong"),s(13,"\u0627\u0633\u062D\u0628\u064A \u0627\u0644\u0645\u0644\u0641 \u0647\u0646\u0627 \u0623\u0648 \u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0646 \u0627\u0644\u062C\u0647\u0627\u0632"),a(),o(14,"span",7),s(15,"\u062A\u0642\u0631\u064A\u0631 PDF \u0637\u0627\u0644\u0639 \u0645\u0646 Blueprint (\u0623\u0648 \u0645\u0644\u0641 JSON \u0644\u0648 \u0639\u0646\u062F\u0643)"),a(),o(16,"button",8),A("click",function(){k(i);let u=H(8);return P(u.click())}),s(17,"\u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u0644\u0641"),a()()(),z(18,Pe,2,1,"p",9)(19,Ce,2,1,"p",10)(20,_e,2,0,"p",11)(21,Se,2,1,"p",11)(22,Ie,55,7)(23,Te,15,0,"section",12),a()}if(n&2){let i;p(6),G("over",r.dragging()),p(12),S(r.error()?18:-1),p(),S(r.detail()?19:-1),p(),S(r.loading()?20:-1),p(),S(r.notice()?21:-1),p(),S((i=r.blueprint())?22:r.error()?-1:23,i)}},styles:[".wrap[_ngcontent-%COMP%]{max-width:1120px;margin:0 auto;padding:26px 18px 70px}.gen-head[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:22px;margin:0 0 6px}.gen-head[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0 0 18px;color:var(--muted);max-width:720px;font-size:13.5px}.card[_ngcontent-%COMP%]{background:#fff;border:1px solid var(--border);border-radius:16px;padding:18px}.card[_ngcontent-%COMP%] + .card[_ngcontent-%COMP%]{margin-top:14px}.drop[_ngcontent-%COMP%]{border-style:dashed;border-width:1.5px;transition:border-color .15s,background .15s}.drop.over[_ngcontent-%COMP%]{border-color:var(--accent);background:#f7f8ff}.drop-inner[_ngcontent-%COMP%]{display:grid;justify-items:center;gap:8px;padding:22px 12px;text-align:center}.drop-mark[_ngcontent-%COMP%]{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:#eef0ff;color:#4338ca;font-size:18px}.muted[_ngcontent-%COMP%]{color:var(--muted);font-size:12.5px}.btn[_ngcontent-%COMP%]{background:var(--accent);color:#fff;border:none;border-radius:10px;padding:8px 14px;font-family:inherit;font-size:12.5px;font-weight:600;cursor:pointer}.btn.ghost[_ngcontent-%COMP%]{background:#fff;color:#4338ca;border:1px solid var(--border)}.notice[_ngcontent-%COMP%]{margin:12px 0 0;padding:10px 12px;border-radius:10px;background:#eef0ff;color:#3730a3;font-size:12.5px}.notice.bad[_ngcontent-%COMP%]{background:#fdeaea;color:#991b1b}.summary-head[_ngcontent-%COMP%]{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;flex-wrap:wrap}.kicker[_ngcontent-%COMP%]{font-size:11px;color:#0f9d58;font-weight:700}.summary[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:2px 0 4px;font-size:18px}.summary-actions[_ngcontent-%COMP%]{display:flex;gap:8px;flex-wrap:wrap}.stats[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin:14px 0}.stats[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{background:#fbfcff;border:1px solid var(--border);border-radius:12px;padding:10px 12px}.stats[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{display:block;font-size:20px}.stats[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:11px;color:var(--muted)}.cols[_ngcontent-%COMP%]{display:grid;grid-template-columns:1.2fr 1fr;gap:16px}h3[_ngcontent-%COMP%]{font-size:13px;margin:0 0 8px}.chips[_ngcontent-%COMP%]{list-style:none;padding:0;margin:0;display:grid;gap:6px}.chips[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;justify-content:space-between;gap:8px;border:1px solid var(--border);border-radius:10px;padding:6px 10px;font-size:12px}.chips[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:var(--muted)}.files[_ngcontent-%COMP%]{list-style:none;padding:0;margin:0;display:grid;gap:4px;font-size:12px}.files[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;justify-content:space-between;border-bottom:1px solid #f2f5fa;padding:5px 0}.files[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--muted)}.preview-head[_ngcontent-%COMP%]{display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px}.preview-frame[_ngcontent-%COMP%]{width:100%;height:620px;border:1px solid var(--border);border-radius:12px;background:#f5f7fb}.hint[_ngcontent-%COMP%]   ol[_ngcontent-%COMP%]{margin:8px 0;padding-inline-start:20px;font-size:13px}.hint[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{margin-bottom:4px}.err-detail[_ngcontent-%COMP%]{font-size:11.5px;line-height:1.6;color:#b42318;background:#fff5f4;border:1px dashed #f3c6c1;border-radius:8px;padding:6px 10px;margin:-4px 0 10px;direction:ltr;text-align:left;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}@media (max-width: 780px){.cols[_ngcontent-%COMP%]{grid-template-columns:1fr}.preview-frame[_ngcontent-%COMP%]{height:480px}}"]})};export{re as GeneratorPageComponent};
