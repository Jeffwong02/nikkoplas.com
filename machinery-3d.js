/* 3D factory-floor layout of the 26 moulding machines, coloured by estimated monthly usage.
   Used on /machinery/ in every language. Needs an import map that maps "three" (see the page).

   EDIT HERE: estimated monthly utilisation per machine, in percent of available hours.
   Machines are listed in the same order as the tonnage table on the page. */
const AVAILABLE_HOURS = 624; // 24 h x 26 working days per month
const MACHINES = [
  // [model, tonnage label, tonnage, estimated usage %]
  ['Kawaguchi KM-50B / JSW 50 EII', '50T', 50, 62],
  ['Kawaguchi KM-50B / JSW 50 EII', '50T', 50, 58],
  ['Kawaguchi KM-50B / JSW 50 EII', '50T', 50, 71],
  ['Lanson GT3 90', '100T', 100, 66],
  ['Niigata 100A', '100T', 100, 54],
  ['Lanson GT3 120', '120T', 120, 74],
  ['JSW 150SB II', '150T', 150, 81],
  ['Toshiba 170G / Kawaguchi KM180B2', '170–180T', 175, 85],
  ['Toshiba 170G / Kawaguchi KM180B2', '170–180T', 175, 79],
  ['Lanson GT3 200S', '200T', 200, 88],
  ['JSW 220J-E II / Kawaguchi KM-220B2', '220T', 220, 92],
  ['JSW 220J-E II / Kawaguchi KM-220B2', '220T', 220, 86],
  ['JSW 220J-E II / Kawaguchi KM-220B2', '220T', 220, 83],
  ['Toyo 220', '220T', 220, 77],
  ['Toshiba 220', '220T', 220, 80],
  ['Toshiba 220', '220T', 220, 73],
  ['Kawaguchi KM-280B2 / JSW 280EIII', '280T', 280, 76],
  ['Mitsubishi 290', '290T', 290, 69],
  ['Lanson GT-3-LS320S', '320T', 320, 72],
  ['JSW J350 EIII / Toyo SI-J350 III', '350T', 350, 84],
  ['JSW J350 EIII / Toyo SI-J350 III', '350T', 350, 81],
  ['JSW J350 EIII / Toyo SI-J350 III', '350T', 350, 78],
  ['JSW J350 EIII / Toyo SI-J350 III', '350T', 350, 70],
  ['JSW J350 EIII / Toyo SI-J350 III', '350T', 350, 65],
  ['Lanson GT3-LS380S', '380T', 380, 61],
  ['JSW J450 EIII', '450T', 450, 57],
].map(([model, label, tons, usage], i) => ({
  id: 'M' + String(i + 1).padStart(2, '0'), model, label, tons, usage,
  tier: tons <= 100 ? 0 : tons <= 250 ? 1 : 2,
}));

const STR = {
  en: {
    tiers: ['50–100T', '120–250T', '260–450T'], all: 'All machines',
    fleet: 'Fleet average', hours: 'Machine hours / month', est: 'est.',
    usage: 'Estimated monthly usage', machine: 'Machine', tonnage: 'Tonnage', h: 'h',
    of: 'of', pick: 'Select a machine in the layout or the chart to see its details.',
    tierAvg: 'Average by tier', units: 'units',
    hint: 'Drag to rotate · scroll or pinch to zoom · tap a machine',
    note: 'Indicative estimates of monthly utilisation, based on 24 hours × 26 working days. We confirm actual machine availability when we quote.',
    legendLow: 'More capacity', legendHigh: 'Busier',
    nogl: 'The 3D view needs WebGL, which this browser has turned off. The usage chart below shows the same figures.',
  },
  'zh-Hant': {
    tiers: ['50–100T', '120–250T', '260–450T'], all: '全部機台',
    fleet: '全廠平均', hours: '每月機台時數', est: '估計',
    usage: '每月預估稼動率', machine: '機台', tonnage: '噸數', h: '小時',
    of: '／', pick: '點選配置圖或下方圖表中的機台以查看詳細資料。',
    tierAvg: '各級別平均', units: '台',
    hint: '拖曳旋轉 · 滾輪或雙指縮放 · 點選機台',
    note: '每月稼動率為參考估計值,以每日 24 小時、每月 26 個工作天計算。實際可用產能將於報價時確認。',
    legendLow: '產能較充裕', legendHigh: '較繁忙',
    nogl: '此瀏覽器未啟用 WebGL,無法顯示 3D 配置圖。下方圖表顯示相同數據。',
  },
  ja: {
    tiers: ['50–100T', '120–250T', '260–450T'], all: '全成形機',
    fleet: '全体平均', hours: '月間稼働時間', est: '推定',
    usage: '月間推定稼働率', machine: '成形機', tonnage: '型締力', h: '時間',
    of: '/', pick: 'レイアウト図または下のグラフで成形機を選ぶと詳細が表示されます。',
    tierAvg: 'クラス別平均', units: '台',
    hint: 'ドラッグで回転 · スクロール/ピンチで拡大縮小 · 成形機をタップ',
    note: '月間稼働率は 1 日 24 時間・月 26 稼働日を基準とした参考推定値です。実際の空き状況はお見積り時にご案内します。',
    legendLow: '余力あり', legendHigh: '繁忙',
    nogl: 'このブラウザでは WebGL が無効のため 3D 表示ができません。下のグラフで同じ数値をご覧いただけます。',
  },
  ko: {
    tiers: ['50–100T', '120–250T', '260–450T'], all: '전체 사출기',
    fleet: '전체 평균', hours: '월간 가동 시간', est: '추정',
    usage: '월간 예상 가동률', machine: '사출기', tonnage: '형체력', h: '시간',
    of: '/', pick: '배치도나 아래 차트에서 사출기를 선택하면 상세 정보가 표시됩니다.',
    tierAvg: '등급별 평균', units: '대',
    hint: '드래그해 회전 · 스크롤/핀치로 확대 · 사출기를 탭하세요',
    note: '월간 가동률은 하루 24시간, 월 26 근무일 기준의 참고용 추정치입니다. 실제 가동 가능 여부는 견적 시 확인해 드립니다.',
    legendLow: '여유 있음', legendHigh: '바쁨',
    nogl: '이 브라우저에서 WebGL이 꺼져 있어 3D 배치도를 표시할 수 없습니다. 아래 차트에서 같은 수치를 확인할 수 있습니다.',
  },
};
const lang = document.documentElement.lang;
const T = STR[lang] || STR[lang.split('-')[0]] || STR.en;

/* usage colour: teal (capacity) -> yellow -> orange (busy) */
const STOPS = [[50, [79, 209, 197]], [72, [255, 209, 102]], [92, [255, 122, 26]]];
function usageRGB(u) {
  if (u <= STOPS[0][0]) return STOPS[0][1];
  for (let i = 1; i < STOPS.length; i++) {
    const [u1, c1] = STOPS[i], [u0, c0] = STOPS[i - 1];
    if (u <= u1) { const t = (u - u0) / (u1 - u0); return c0.map((v, k) => Math.round(v + (c1[k] - v) * t)); }
  }
  return STOPS[STOPS.length - 1][1];
}
const css = (u) => `rgb(${usageRGB(u).join(',')})`;
const avg = (list) => Math.round(list.reduce((a, m) => a + m.usage, 0) / list.length);
const hrs = (u) => Math.round(u / 100 * AVAILABLE_HOURS);

const $ = (id) => document.getElementById(id);
const stage = $('m3dStage'), panel = $('m3dPanel'), barsEl = $('m3dBars');
let selected = null, tierFilter = -1, onSelect3D = () => {}, onFilter3D = () => {};

/* ---------- panel, filters, bars (work without WebGL) ---------- */
function renderPanel() {
  const fleetAvg = avg(MACHINES), fleetHrs = MACHINES.reduce((a, m) => a + hrs(m.usage), 0);
  const tiers = T.tiers.map((name, t) => { const l = MACHINES.filter((m) => m.tier === t); return { name, n: l.length, a: avg(l) }; });
  const m = selected;
  panel.innerHTML = `
    <div class="m3d-kpis">
      <div><span>${T.fleet}</span><strong>${fleetAvg}%</strong></div>
      <div><span>${T.hours}</span><strong>${fleetHrs.toLocaleString()} ${T.h}</strong></div>
    </div>
    <div class="m3d-sel">${m ? `
      <span class="m3d-eyebrow">${T.machine} ${m.id}</span>
      <strong class="m3d-sel-model">${m.model}</strong>
      <dl>
        <div><dt>${T.tonnage}</dt><dd>${m.label}</dd></div>
        <div><dt>${T.usage}</dt><dd style="color:${css(m.usage)}">${m.usage}%</dd></div>
        <div><dt>${T.hours}</dt><dd>~${hrs(m.usage)} ${T.of} ${AVAILABLE_HOURS} ${T.h}</dd></div>
      </dl>
      <div class="m3d-meter"><i style="width:${m.usage}%;background:${css(m.usage)}"></i></div>`
      : `<p class="m3d-pick">${T.pick}</p>`}
    </div>
    <div class="m3d-tiers"><span class="m3d-eyebrow">${T.tierAvg}</span>
      ${tiers.map((t) => `<div class="m3d-tier"><span>${t.name} · ${t.n} ${T.units}</span><b>${t.a}%</b><div class="m3d-meter"><i style="width:${t.a}%;background:${css(t.a)}"></i></div></div>`).join('')}
    </div>
    <div class="m3d-legend"><span>${T.legendLow}</span><i></i><span>${T.legendHigh}</span></div>`;
}
function renderBars() {
  barsEl.innerHTML = MACHINES.map((m, i) => `
    <button type="button" class="m3d-bar${selected === m ? ' on' : ''}${tierFilter >= 0 && m.tier !== tierFilter ? ' dim' : ''}" data-i="${i}"
      aria-pressed="${selected === m}" aria-label="${m.id}, ${m.model}, ${m.label}, ${T.usage} ${m.usage}%">
      <span class="m3d-bar-col"><i style="height:${m.usage}%;background:${css(m.usage)}"></i></span>
      <span class="m3d-bar-pct">${m.usage}%</span><span class="m3d-bar-id">${m.id}</span><span class="m3d-bar-t">${m.label}</span>
    </button>`).join('');
}
function select(m) { selected = selected === m ? null : m; renderPanel(); renderBars(); onSelect3D(selected); }
function setFilter(t) {
  tierFilter = t;
  $('m3dFilters').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.t === t)));
  if (selected && t >= 0 && selected.tier !== t) selected = null;
  renderPanel(); renderBars(); onFilter3D(t); onSelect3D(selected);
}
$('m3dFilters').innerHTML = [[-1, T.all], ...T.tiers.map((n, i) => [i, n])]
  .map(([t, n]) => `<button type="button" data-t="${t}" aria-pressed="${t === -1}">${n}</button>`).join('');
$('m3dFilters').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setFilter(+b.dataset.t); });
barsEl.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) select(MACHINES[+b.dataset.i]); });
$('m3dHint').textContent = T.hint;
$('m3dNote').textContent = T.note;
renderPanel(); renderBars();

/* ---------- 3D scene ---------- */
try {
  const THREE = await import('three');
  const { OrbitControls } = await import('three/addons/controls/OrbitControls.js');
  const canvas = $('m3dCanvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a1424);
  scene.fog = new THREE.Fog(0x0a1424, 40, 80);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
  camera.position.set(15, 17, 24);
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(0, 0.5, 0);
  controls.enableDamping = true;
  controls.maxPolarAngle = Math.PI * 0.46;
  controls.minDistance = 10; controls.maxDistance = 55;
  controls.enablePan = false;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  controls.autoRotate = !RM; controls.autoRotateSpeed = 0.5;
  controls.addEventListener('start', () => { controls.autoRotate = false; });

  scene.add(new THREE.HemisphereLight(0xcfe2ff, 0x0a1424, 1.4));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(10, 22, 12); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 60 });
  scene.add(sun);

  // floor, aisles and grid
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(44, 30), new THREE.MeshStandardMaterial({ color: 0x1a2740, roughness: 0.9 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const grid = new THREE.GridHelper(44, 44, 0x2b3d5c, 0x1f2f4a); grid.position.y = 0.005; scene.add(grid);
  const aisleMat = new THREE.MeshBasicMaterial({ color: 0xe8c547, transparent: true, opacity: 0.55 });
  [-3.4, 3.0].forEach((z) => [-1, 1].forEach((s) => {
    const l = new THREE.Mesh(new THREE.PlaneGeometry(36, 0.08), aisleMat); l.rotation.x = -Math.PI / 2; l.position.set(0, 0.01, z + s * 0.9); scene.add(l);
  }));

  // machine geometry, scaled by tonnage
  const paint = new THREE.MeshStandardMaterial({ color: 0xdfe6ee, roughness: 0.5, metalness: 0.1 });
  const base = new THREE.MeshStandardMaterial({ color: 0x3a4a63, roughness: 0.7, metalness: 0.2 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x9aa7b8, roughness: 0.35, metalness: 0.8 });
  const hopperMat = new THREE.MeshStandardMaterial({ color: 0x1f6bff, roughness: 0.4 });
  const ROW_Z = [6.4, -0.2, -7.0];
  const units = [];
  const pick = [];
  const perTier = [0, 0, 0], tierCount = [0, 1, 2].map((t) => MACHINES.filter((m) => m.tier === t).length);
  MACHINES.forEach((m) => {
    const s = 0.62 + (m.tons / 450) * 0.75, w = 1.0 * s, L = 3.4 * s;
    const g = new THREE.Group();
    const add = (geo, mat, x, y, z) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    add(new THREE.BoxGeometry(w, 0.7 * s, L), base, 0, 0.35 * s, 0);
    const clamp = add(new THREE.BoxGeometry(w * 1.05, 0.95 * s, L * 0.42), paint, 0, 0.7 * s + 0.475 * s, -L * 0.27);
    [-1, 1].forEach((sx) => [-1, 1].forEach((sy) => add(new THREE.CylinderGeometry(0.04 * s, 0.04 * s, L * 0.22, 10).rotateX(Math.PI / 2), steel, sx * w * 0.32, 0.7 * s + 0.475 * s + sy * 0.3 * s, L * 0.02)));
    add(new THREE.BoxGeometry(w * 0.9, 0.9 * s, 0.12 * s), paint, 0, 0.7 * s + 0.45 * s, L * 0.14);
    add(new THREE.CylinderGeometry(0.13 * s, 0.13 * s, L * 0.36, 16).rotateX(Math.PI / 2), steel, 0, 0.7 * s + 0.35 * s, L * 0.32);
    add(new THREE.BoxGeometry(w * 0.55, 0.5 * s, L * 0.2), paint, 0, 0.7 * s + 0.25 * s, L * 0.42);
    add(new THREE.ConeGeometry(0.28 * s, 0.5 * s, 16).rotateX(Math.PI), hopperMat, 0, 0.7 * s + 0.75 * s, L * 0.38);
    // usage: beacon and floor pad
    const rgb = usageRGB(m.usage), col = new THREE.Color(`rgb(${rgb.join(',')})`);
    add(new THREE.CylinderGeometry(0.025, 0.025, 0.8, 8), steel, w * 0.42, 0.7 * s + 0.95 * s + 0.4, -L * 0.42);
    const lightMat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.4 });
    add(new THREE.CylinderGeometry(0.11, 0.11, 0.22, 16), lightMat, w * 0.42, 0.7 * s + 0.95 * s + 0.9, -L * 0.42);
    const padMat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.28 });
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.35, L + 0.35), padMat);
    pad.rotation.x = -Math.PI / 2; pad.position.y = 0.012; g.add(pad);
    // a usage bar on the floor beside the machine
    const barMat = new THREE.MeshBasicMaterial({ color: col });
    const bar = new THREE.Mesh(new THREE.PlaneGeometry(0.16, L * m.usage / 100), barMat);
    bar.rotation.x = -Math.PI / 2; bar.position.set(w / 2 + 0.3, 0.014, L / 2 - (L * m.usage / 100) / 2); g.add(bar);

    const t = m.tier, idx = perTier[t]++;
    const pitch = [1.75, 1.9, 2.35][t], n = tierCount[t];
    g.position.set((idx - (n - 1) / 2) * pitch, 0, ROW_Z[t]);
    g.userData = { m };
    scene.add(g);
    g.traverse((o) => { if (o.isMesh) { o.userData.m = m; pick.push(o); } });
    units.push({ m, g, clamp, lightMat, padMat, top: 0.7 * s + 0.95 * s + 1.2 });
  });

  // HTML labels above each machine
  const labelsEl = $('m3dLabels');
  units.forEach((u) => {
    const d = document.createElement('span');
    d.className = 'm3d-label'; d.textContent = `${u.m.id} · ${u.m.usage}%`;
    labelsEl.appendChild(d); u.label = d;
  });

  const tip = $('m3dTip');
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  let hover = null;
  function hit(e) {
    const r = canvas.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const h = ray.intersectObjects(pick, false).find((x) => tierFilter < 0 || x.object.userData.m.tier === tierFilter);
    return h ? h.object.userData.m : null;
  }
  canvas.addEventListener('pointermove', (e) => {
    hover = hit(e);
    canvas.style.cursor = hover ? 'pointer' : 'grab';
    if (hover) {
      const r = stage.getBoundingClientRect();
      tip.hidden = false;
      tip.innerHTML = `<b>${hover.id} · ${hover.label}</b><span>${hover.model}</span><span>${T.usage}: <em style="color:${css(hover.usage)}">${hover.usage}%</em> (~${hrs(hover.usage)} ${T.h})</span>`;
      tip.style.left = Math.min(e.clientX - r.left + 14, r.width - 250) + 'px';
      tip.style.top = (e.clientY - r.top + 14) + 'px';
    } else tip.hidden = true;
  });
  canvas.addEventListener('pointerleave', () => { hover = null; tip.hidden = true; });
  let down = null;
  canvas.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const m = hit(e); if (m) select(m);
  });

  function paintState() {
    units.forEach((u) => {
      const dim = tierFilter >= 0 && u.m.tier !== tierFilter, sel = selected === u.m;
      u.g.scale.setScalar(sel ? 1.04 : 1);
      u.padMat.opacity = dim ? 0.06 : sel ? 0.6 : 0.28;
      u.lightMat.emissiveIntensity = dim ? 0.15 : sel ? 2.6 : 1.4;
      u.dim = dim;
      u.label.classList.toggle('on', sel);
      u.label.classList.toggle('dim', dim);
    });
  }
  // dimmed machines get their own faded copies of the shared materials
  const fade = new Map();
  function fadedOf(mat) { if (!fade.has(mat)) { const f = mat.clone(); f.transparent = true; f.opacity = 0.18; fade.set(mat, f); } return fade.get(mat); }
  units.forEach((u) => u.g.children.forEach((o) => { if (o.material) o.userData.mat = o.material; }));
  function applyDim() {
    units.forEach((u) => u.g.children.forEach((o) => {
      if (!o.userData.mat || o.userData.mat === u.padMat) return;
      o.material = u.dim ? fadedOf(o.userData.mat) : o.userData.mat;
    }));
  }
  onFilter3D = () => { paintState(); applyDim(); };
  onSelect3D = (m) => {
    paintState(); applyDim();
    if (m) { const u = units.find((x) => x.m === m); controls.autoRotate = false; focus.set(u.g.position.x * 0.6, 0.5, u.g.position.z * 0.6); }
    else focus.set(0, 0.5, 0);
  };
  const focus = new THREE.Vector3(0, 0.5, 0);
  paintState();

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.position.setLength(w / h < 0.8 ? 46 : w < 640 ? 40 : 32);
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(stage); resize();

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(stage);
  const v = new THREE.Vector3();
  (function loop() {
    requestAnimationFrame(loop);
    if (!visible) return;
    controls.target.lerp(focus, 0.08);
    controls.update();
    renderer.render(scene, camera);
    const w = stage.clientWidth, h = stage.clientHeight;
    units.forEach((u) => {
      v.set(u.g.position.x, u.top, u.g.position.z).project(camera);
      /* labels: the selected or hovered machine, or every machine in a filtered tier */
      const show = v.z < 1 && (u.m === selected || u.m === hover || (tierFilter >= 0 && !u.dim && w >= 640));
      u.label.style.display = show ? '' : 'none';
      if (show) u.label.style.transform = `translate(${(v.x * 0.5 + 0.5) * w}px,${(-v.y * 0.5 + 0.5) * h}px) translate(-50%,-100%)`;
    });
  })();
} catch (err) {
  console.warn('3D layout unavailable:', err);
  stage.classList.add('m3d-off');
  stage.insertAdjacentHTML('beforeend', `<p class="m3d-nogl">${T.nogl}</p>`);
}
