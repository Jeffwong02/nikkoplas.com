/* Mould-fit checker for /machinery/ (all languages).
   Machine data below matches the table on the page; both are generated from the factory's machine list. */
const MACHINES = [{"id": "M01", "model": "Kawaguchi KM-50B", "tons": 50, "tx": 310, "ty": 310, "mmin": 150, "mmax": 300, "stroke": 500, "shot": 50, "core": false}, {"id": "M02", "model": "JSW 50 EII", "tons": 50, "tx": 310, "ty": 310, "mmin": 150, "mmax": 300, "stroke": 500, "shot": 50, "core": false}, {"id": "M03", "model": "JSW 50 EII", "tons": 50, "tx": 310, "ty": 310, "mmin": 150, "mmax": 300, "stroke": 500, "shot": 50, "core": false}, {"id": "M04", "model": "Lanson GT3-LS90S", "tons": 90, "tx": 360, "ty": 360, "mmin": 185, "mmax": 385, "stroke": 320, "shot": 120, "core": true}, {"id": "M05", "model": "Niigata AN 100E", "tons": 100, "tx": 410, "ty": 410, "mmin": 200, "mmax": 400, "stroke": 680, "shot": 113, "core": false}, {"id": "M06", "model": "Lanson GT3-LS120S", "tons": 120, "tx": 620, "ty": 620, "mmin": 185, "mmax": 445, "stroke": 410, "shot": 160, "core": true}, {"id": "M07", "model": "JSW J150 EII-M", "tons": 150, "tx": 510, "ty": 510, "mmin": 220, "mmax": 450, "stroke": 780, "shot": 280, "core": false}, {"id": "M08", "model": "Toshiba 170G", "tons": 170, "tx": 510, "ty": 510, "mmin": 190, "mmax": 524, "stroke": 860, "shot": 255, "core": false}, {"id": "M09", "model": "Kawaguchi KM-180B2", "tons": 180, "tx": 510, "ty": 510, "mmin": 200, "mmax": 500, "stroke": 840, "shot": 280, "core": true}, {"id": "M10", "model": "Lanson GT3-LS200", "tons": 200, "tx": 510, "ty": 510, "mmin": 185, "mmax": 520, "stroke": 490, "shot": 340, "core": true}, {"id": "M11", "model": "Toshiba 220G", "tons": 220, "tx": 560, "ty": 560, "mmin": 240, "mmax": 690, "stroke": 1000, "shot": 430, "core": false}, {"id": "M12", "model": "Kawaguchi KM-220B2", "tons": 220, "tx": 560, "ty": 560, "mmin": 250, "mmax": 524, "stroke": 1100, "shot": 405, "core": true}, {"id": "M13", "model": "JSW J220 EII", "tons": 220, "tx": 580, "ty": 580, "mmin": 230, "mmax": 500, "stroke": 950, "shot": 418, "core": false}, {"id": "M14", "model": "JSW J220 EII", "tons": 220, "tx": 580, "ty": 580, "mmin": 230, "mmax": 500, "stroke": 950, "shot": 418, "core": false}, {"id": "M15", "model": "Toshiba 220G", "tons": 220, "tx": 560, "ty": 560, "mmin": 240, "mmax": 690, "stroke": 1000, "shot": 430, "core": true}, {"id": "M16", "model": "JSW J280 EII", "tons": 280, "tx": 610, "ty": 610, "mmin": 300, "mmax": 600, "stroke": 1060, "shot": 540, "core": true}, {"id": "M17", "model": "Kawaguchi KM-280B2", "tons": 280, "tx": 610, "ty": 610, "mmin": 300, "mmax": 600, "stroke": 1060, "shot": 540, "core": true}, {"id": "M18", "model": "Mitsubishi 290", "tons": 290, "tx": 660, "ty": 660, "mmin": 300, "mmax": 750, "stroke": 1150, "shot": 1120, "core": true}, {"id": "M19", "model": "Lanson GT3-LS320", "tons": 320, "tx": 670, "ty": 670, "mmin": 250, "mmax": 670, "stroke": 580, "shot": 760, "core": true}, {"id": "M20", "model": "Toyo SI-350 III", "tons": 350, "tx": 810, "ty": 810, "mmin": 300, "mmax": 650, "stroke": 1180, "shot": 763, "core": true}, {"id": "M21", "model": "Toyo SI-350 III", "tons": 350, "tx": 810, "ty": 810, "mmin": 300, "mmax": 650, "stroke": 1180, "shot": 763, "core": true}, {"id": "M22", "model": "JSW J350 EII", "tons": 350, "tx": 730, "ty": 730, "mmin": 320, "mmax": 670, "stroke": 1370, "shot": 810, "core": true}, {"id": "M23", "model": "JSW J350 EII", "tons": 350, "tx": 730, "ty": 730, "mmin": 320, "mmax": 670, "stroke": 1370, "shot": 810, "core": true}, {"id": "M24", "model": "JSW J350 EII", "tons": 350, "tx": 730, "ty": 730, "mmin": 320, "mmax": 670, "stroke": 1370, "shot": 810, "core": true}, {"id": "M25", "model": "Lanson GT3-LS380", "tons": 380, "tx": 730, "ty": 700, "mmin": 265, "mmax": 745, "stroke": 655, "shot": 960, "core": true}, {"id": "M26", "model": "JSW J450 EIII", "tons": 450, "tx": 810, "ty": 810, "mmin": 380, "mmax": 800, "stroke": 1550, "shot": 1360, "core": true}];

const STR = {
  en: {
    w: 'Mould width', h: 'Mould height', t: 'Mould thickness', mm: 'mm',
    opt: 'Optional', tons: 'Clamping force needed', T: 'T', shot: 'Shot weight', g: 'g',
    depth: 'Part depth', core: 'Hydraulic core pulling needed?', yes: 'Yes', no: 'No',
    est: 'Not sure of the tonnage? Estimate it', area: 'Projected area, all cavities', cm2: 'cm²', resin: 'Resin',
    use: 'Use estimate', estNote: 'Rough guide: projected area × resin factor + 10%. We confirm with your drawing.',
    check: 'Check fit', reset: 'Clear',
    start: 'Enter your mould width, height and thickness to see which machines can run it.',
    none: 'None of our 26 machines fits these figures. Send us the drawing and we will check the options with you.',
    some: (n) => `${n} of our 26 machines can run this mould.`,
    best: 'Smallest suitable machine', only: 'Show matching machines only',
    send: 'Send this mould for a quote', fit: 'Fits', tight: 'Close to the limit', no_: 'Does not fit',
    r: { tie: 'Tie bars too narrow', thin: 'Mould too thin', thick: 'Mould too thick', tons: 'Not enough tonnage',
         shot: 'Shot weight too high', stroke: 'Opening stroke too short', core: 'No core puller' },
    tightR: { tie: 'tie bars', tons: 'tonnage', shot: 'shot weight', stroke: 'opening' },
    grpFit: (n) => `${n} fit`,
    mailSubject: 'Mould fit check - machinery page',
    mailBody: (f, best) => `Hi Nikkoplas,\n\nI checked my mould on your machinery page:\n${f}\n\nSuggested machine: ${best}\n\nPlease advise. I can send the drawing.`,
    notes: 'Tie-bar check allows the mould to be turned 90°. Opening stroke is checked as 2 × part depth + 10 mm. Figures are a first check only; we confirm the machine when we review your mould drawing.',
  },
  'zh-Hant': {
    w: '模具寬度', h: '模具高度', t: '模具厚度', mm: 'mm',
    opt: '選填', tons: '所需鎖模力', T: 'T', shot: '射出重量', g: 'g',
    depth: '成品深度', core: '是否需要油壓抽芯?', yes: '需要', no: '不需要',
    est: '不確定噸數?立即估算', area: '投影面積(全部模穴)', cm2: 'cm²', resin: '樹脂',
    use: '帶入估算值', estNote: '粗估:投影面積 × 樹脂係數 + 10%。實際以圖面確認為準。',
    check: '檢查', reset: '清除',
    start: '輸入模具寬度、高度與厚度,即可查看哪些機台可以生產。',
    none: '26 台機台都不符合這組數據。歡迎寄送圖面,我們會與您討論可行方案。',
    some: (n) => `26 台機台中有 ${n} 台可以生產此模具。`,
    best: '最小適用機台', only: '只顯示適用機台',
    send: '以此模具索取報價', fit: '適用', tight: '接近上限', no_: '不適用',
    r: { tie: '格林柱間距不足', thin: '模具太薄', thick: '模具太厚', tons: '鎖模力不足',
         shot: '射出重量超過', stroke: '開模行程不足', core: '無抽芯' },
    tightR: { tie: '格林柱', tons: '鎖模力', shot: '射出量', stroke: '開模行程' },
    grpFit: (n) => `${n} 台適用`,
    mailSubject: '模具適用檢查 - 機台頁面',
    mailBody: (f, best) => `您好,\n\n我在機台頁面檢查了模具:\n${f}\n\n建議機台:${best}\n\n請協助評估,我可以提供圖面。`,
    notes: '格林柱檢查允許模具旋轉 90°。開模行程以 2 × 成品深度 + 10 mm 計算。此為初步檢查,實際機台以審閱模具圖面後確認。',
  },
  ja: {
    w: '金型幅', h: '金型高さ', t: '金型厚さ', mm: 'mm',
    opt: '任意', tons: '必要型締力', T: 'T', shot: 'ショット重量', g: 'g',
    depth: '製品深さ', core: '油圧コア抜きが必要ですか?', yes: '必要', no: '不要',
    est: '型締力が分からない場合は概算', area: '投影面積(全キャビティ)', cm2: 'cm²', resin: '樹脂',
    use: '概算値を使う', estNote: '目安:投影面積 × 樹脂係数 + 10%。図面で最終確認します。',
    check: 'チェック', reset: 'クリア',
    start: '金型の幅・高さ・厚さを入力すると、成形可能な機械が表示されます。',
    none: '26台のいずれもこの条件に合いません。図面をお送りいただければ、対応方法をご提案します。',
    some: (n) => `26台中 ${n} 台でこの金型を成形できます。`,
    best: '最小の適合機', only: '適合機のみ表示',
    send: 'この金型で見積りを依頼', fit: '適合', tight: '上限に近い', no_: '不適合',
    r: { tie: 'タイバー間隔不足', thin: '金型が薄すぎる', thick: '金型が厚すぎる', tons: '型締力不足',
         shot: 'ショット重量超過', stroke: '型開ストローク不足', core: 'コア抜きなし' },
    tightR: { tie: 'タイバー', tons: '型締力', shot: 'ショット重量', stroke: '型開き' },
    grpFit: (n) => `${n}台適合`,
    mailSubject: '金型適合チェック - 設備ページ',
    mailBody: (f, best) => `Nikkoplas ご担当者様\n\n設備ページで金型を確認しました:\n${f}\n\n候補の成形機:${best}\n\nご検討をお願いします。図面をお送りできます。`,
    notes: 'タイバーの確認では金型を90°回転して載せる場合も含みます。型開ストロークは 2 × 製品深さ + 10 mm で計算しています。初期確認用の目安であり、金型図面の確認後に成形機を確定します。',
  },
  ko: {
    w: '금형 폭', h: '금형 높이', t: '금형 두께', mm: 'mm',
    opt: '선택', tons: '필요 형체력', T: 'T', shot: '사출 중량', g: 'g',
    depth: '제품 깊이', core: '유압 코어 풀링이 필요합니까?', yes: '필요', no: '불필요',
    est: '형체력을 모르시나요? 추정하기', area: '투영 면적(전체 캐비티)', cm2: 'cm²', resin: '수지',
    use: '추정값 사용', estNote: '대략적 기준: 투영 면적 × 수지 계수 + 10%. 도면으로 최종 확인합니다.',
    check: '확인', reset: '초기화',
    start: '금형 폭, 높이, 두께를 입력하면 생산 가능한 사출기를 보여 드립니다.',
    none: '26대 중 이 조건에 맞는 사출기가 없습니다. 도면을 보내 주시면 가능한 방안을 함께 검토하겠습니다.',
    some: (n) => `26대 중 ${n}대에서 이 금형을 생산할 수 있습니다.`,
    best: '가장 작은 적합 사출기', only: '적합한 사출기만 보기',
    send: '이 금형으로 견적 요청', fit: '적합', tight: '한계에 가까움', no_: '부적합',
    r: { tie: '타이바 간격 부족', thin: '금형이 너무 얇음', thick: '금형이 너무 두꺼움', tons: '형체력 부족',
         shot: '사출 중량 초과', stroke: '형개 스트로크 부족', core: '코어 풀러 없음' },
    tightR: { tie: '타이바', tons: '형체력', shot: '사출 중량', stroke: '형개' },
    grpFit: (n) => `${n}대 적합`,
    mailSubject: '금형 적합성 확인 - 설비 페이지',
    mailBody: (f, best) => `안녕하세요,\n\n설비 페이지에서 금형을 확인했습니다:\n${f}\n\n추천 사출기: ${best}\n\n검토 부탁드립니다. 도면을 보내 드릴 수 있습니다.`,
    notes: '타이바 확인은 금형을 90° 돌려 장착하는 경우도 포함합니다. 형개 스트로크는 2 × 제품 깊이 + 10 mm로 계산합니다. 초기 확인용이며, 금형 도면 검토 후 사출기를 확정합니다.',
  },
};
const lang = document.documentElement.lang;
const T = STR[lang] || STR[lang.split('-')[0]] || STR.en;
const RESINS = [['PS', 0.25], ['ABS', 0.3], ['PP', 0.3], ['PC/ABS', 0.4], ['PA (Nylon)', 0.45], ['PC', 0.5]];

const form = document.getElementById('fitForm');
const out = document.getElementById('fitResult');
const table = document.getElementById('fitTable');
if (form && table) {
  const field = (id, label, unit, hint) => `
    <label class="fit-f" for="${id}"><span>${label}${hint ? ` <em>${hint}</em>` : ''}</span>
      <span class="fit-in"><input id="${id}" name="${id}" type="number" inputmode="decimal" min="0" step="any"><b>${unit}</b></span></label>`;
  form.innerHTML = `
    <div class="fit-grid">
      ${field('fW', T.w, T.mm)}${field('fH', T.h, T.mm)}${field('fT', T.t, T.mm)}
      ${field('fTons', T.tons, T.T, T.opt)}${field('fShot', T.shot, T.g, T.opt)}${field('fDepth', T.depth, T.mm, T.opt)}
    </div>
    <fieldset class="fit-core"><legend>${T.core}</legend>
      <label><input type="radio" name="fCore" value="0" checked> ${T.no}</label>
      <label><input type="radio" name="fCore" value="1"> ${T.yes}</label>
    </fieldset>
    <details class="fit-est"><summary>${T.est}</summary>
      <div class="fit-est-row">
        ${field('fArea', T.area, T.cm2)}
        <label class="fit-f" for="fResin"><span>${T.resin}</span><span class="fit-in"><select id="fResin">${RESINS.map(([n, k]) => `<option value="${k}">${n}</option>`).join('')}</select></span></label>
        <button type="button" class="fit-btn ghost" id="fUse">${T.use}</button>
      </div>
      <p class="fit-small">${T.estNote}</p>
    </details>
    <div class="fit-actions">
      <button type="submit" class="fit-btn">${T.check}</button>
      <button type="reset" class="fit-btn ghost">${T.reset}</button>
      <label class="fit-only"><input type="checkbox" id="fOnly"> ${T.only}</label>
    </div>
    <p class="fit-small">${T.notes}</p>`;

  // status column in the machine table
  table.querySelector('thead tr').insertAdjacentHTML('beforeend', `<th class="fit-col">${table.dataset.fitLabel || T.fit}</th>`);
  const rows = [...table.querySelectorAll('tbody tr[data-id]')];
  const groups = [...table.querySelectorAll('tbody tr.fit-grp')].map((g) => {
    const th = g.querySelector('th'); th.colSpan = 9;
    const em = document.createElement('em'); th.appendChild(em);
    const members = []; let r = g.nextElementSibling;
    while (r && r.dataset.id) { members.push(r); r = r.nextElementSibling; }
    return { g, em, members };
  });
  rows.forEach((r) => r.insertAdjacentHTML('beforeend', '<td class="fit-col"><span class="fit-st">–</span></td>'));

  const num = (id) => { const v = parseFloat(document.getElementById(id).value); return v > 0 ? v : null; };
  function evaluate(m, q) {
    const bad = [], tight = [];
    const fitsTie = (a, b) => a <= m.tx && b <= m.ty;
    if (!(fitsTie(q.w, q.h) || fitsTie(q.h, q.w))) bad.push('tie');
    else if (Math.min(Math.max(q.w / m.tx, q.h / m.ty), Math.max(q.h / m.tx, q.w / m.ty)) > 0.95) tight.push('tie');
    if (q.t < m.mmin) bad.push('thin'); else if (q.t > m.mmax) bad.push('thick');
    if (q.tons) { if (q.tons > m.tons) bad.push('tons'); else if (q.tons > m.tons * 0.9) tight.push('tons'); }
    if (q.shot) { if (q.shot > m.shot) bad.push('shot'); else if (q.shot > m.shot * 0.8) tight.push('shot'); }
    if (q.depth) { const need = 2 * q.depth + 10; if (need > m.stroke) bad.push('stroke'); else if (need > m.stroke * 0.9) tight.push('stroke'); }
    if (q.core && !m.core) bad.push('core');
    return { bad, tight };
  }
  function run() {
    const q = { w: num('fW'), h: num('fH'), t: num('fT'), tons: num('fTons'), shot: num('fShot'), depth: num('fDepth'),
      core: form.querySelector('input[name="fCore"]:checked').value === '1' };
    const only = document.getElementById('fOnly').checked;
    if (!q.w || !q.h || !q.t) {
      rows.forEach((r) => { r.hidden = false; r.className = ''; r.querySelector('.fit-st').outerHTML = '<span class="fit-st">–</span>'; });
      out.innerHTML = `<p class="fit-msg">${T.start}</p>`;
      groups.forEach((x) => { x.em.textContent = ''; x.g.hidden = false; });
      return;
    }
    const ok = [];
    rows.forEach((r) => {
      const m = MACHINES.find((x) => x.id === r.dataset.id), e = evaluate(m, q), cell = r.querySelector('.fit-st');
      const state = e.bad.length ? 'no' : e.tight.length ? 'tight' : 'ok';
      r.className = 'fit-' + state;
      r.hidden = only && state === 'no';
      if (state !== 'no') ok.push(m);
      cell.outerHTML = state === 'no'
        ? `<span class="fit-st"><b>✕ ${T.no_}</b>${e.bad.map((k) => `<i>${T.r[k]}</i>`).join('')}</span>`
        : state === 'tight'
          ? `<span class="fit-st"><b>! ${T.tight}</b><i>${e.tight.map((k) => T.tightR[k]).join(', ')}</i></span>`
          : `<span class="fit-st"><b>✓ ${T.fit}</b></span>`;
    });
    groups.forEach((x) => {
      const n = x.members.filter((r) => r.className !== 'fit-no').length;
      x.em.textContent = T.grpFit(n);
      x.g.hidden = only && !n;
    });
    const best = ok.find((m) => !evaluate(m, q).tight.length) || ok[0];
    const facts = [`${T.w}: ${q.w} ${T.mm}`, `${T.h}: ${q.h} ${T.mm}`, `${T.t}: ${q.t} ${T.mm}`,
      q.tons && `${T.tons}: ${q.tons} ${T.T}`, q.shot && `${T.shot}: ${q.shot} ${T.g}`, q.depth && `${T.depth}: ${q.depth} ${T.mm}`,
      `${T.core} ${q.core ? T.yes : T.no}`].filter(Boolean).join('\n');
    const bestTxt = best ? `${best.id} ${best.model} (${best.tons}T)` : '-';
    const mail = `mailto:bntee@nikkoplas.com,jeffwong@nikkoplas.com?subject=${encodeURIComponent(T.mailSubject)}&body=${encodeURIComponent(T.mailBody(facts, bestTxt))}`;
    out.innerHTML = ok.length
      ? `<p class="fit-msg ok"><strong>${T.some(ok.length)}</strong></p>
         <div class="fit-best"><span>${T.best}</span><strong>${best.id} · ${best.model}</strong><em>${best.tons}T · ${best.tx}×${best.ty} mm · ${best.mmin}–${best.mmax} mm</em></div>
         <div class="fit-chips">${ok.map((m) => `<a href="#row-${m.id}" class="${evaluate(m, q).tight.length ? 'tight' : ''}">${m.id} · ${m.tons}T</a>`).join('')}</div>
         <a class="fit-btn" href="${mail}">${T.send} →</a>`
      : `<p class="fit-msg none"><strong>${T.none}</strong></p><a class="fit-btn" href="${mail}">${T.send} →</a>`;
  }
  form.addEventListener('submit', (e) => { e.preventDefault(); run(); });
  form.addEventListener('input', run);
  form.addEventListener('reset', () => setTimeout(run, 0));
  document.getElementById('fUse').addEventListener('click', () => {
    const a = num('fArea'); if (!a) return;
    document.getElementById('fTons').value = Math.ceil(a * parseFloat(document.getElementById('fResin').value) * 1.1);
    run();
  });
  out.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#row-"]'); if (!a) return;
    e.preventDefault();
    const r = document.getElementById(a.getAttribute('href').slice(1));
    r.scrollIntoView({ behavior: 'smooth', block: 'center' });
    r.classList.add('fit-flash'); setTimeout(() => r.classList.remove('fit-flash'), 1600);
  });
  run();
}
