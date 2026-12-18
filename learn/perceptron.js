
/* ─── State ─────────────────────────── */
let x1 = 0, x2 = 0;
let currentPreset = null;

const PRESETS = {
  and:  { targets: { '00':0,'10':0,'01':0,'11':1 }, w1:1,  w2:1,  b:-1.5 },
  or:   { targets: { '00':0,'10':1,'01':1,'11':1 }, w1:1,  w2:1,  b:-0.5 },
  xor:  { targets: { '00':0,'10':1,'01':1,'11':0 }, w1:1,  w2:1,  b:-1.5 },
  custom:{ targets: null,                            w1:0,  w2:0,  b:0    },
};

/* ─── DOM helpers ───────────────────── */
function el(id) { return document.getElementById(id); }
function getW1()   { return parseFloat(el('slider-w1').value); }
function getW2()   { return parseFloat(el('slider-w2').value); }
function getBias() { return parseFloat(el('slider-bias').value); }

function compute(xi1, xi2) {
  const z = getW1()*xi1 + getW2()*xi2 + getBias();
  return { z, fires: z > 0 };
}

/* ─── Update everything ─────────────── */
function update() {
  el('btn-x1').setAttribute('aria-pressed',String(!!x1)); el('btn-x2').setAttribute('aria-pressed',String(!!x2));
  const w1 = getW1(), w2 = getW2(), bias = getBias();

  // Value labels
  el('val-w1').textContent   = w1.toFixed(1);
  el('val-w2').textContent   = w2.toFixed(1);
  el('val-bias').textContent = bias.toFixed(1);

  // Computation display
  el('disp-w1').textContent   = w1.toFixed(1);
  el('disp-w2').textContent   = w2.toFixed(1);
  el('disp-bias').textContent = bias.toFixed(1);
  el('disp-x1').textContent   = x1;
  el('disp-x2').textContent   = x2;

  const { z, fires } = compute(x1, x2);
  el('disp-sum').textContent = z.toFixed(2);
  if (fires) {
    el('disp-output').textContent  = '● Fires!';
    el('disp-output').className    = 'result';
  } else {
    el('disp-output').textContent  = '● No fire';
    el('disp-output').className    = 'no-fire';
  }

  // Decision boundary SVG
  updateBoundary(w1, w2, bias);

  // Truth table
  const targets = currentPreset ? PRESETS[currentPreset].targets : null;
  const inputs  = [['00',0,0],['10',1,0],['01',0,1],['11',1,1]];
  let allCorrect = true;
  inputs.forEach(([key, i1, i2]) => {
    const { fires: f } = compute(i1, i2);
    const tgt = targets ? targets[key] : null;
    el(`o-${key}`).textContent = f ? '1' : '0';
    el(`t-${key}`).textContent = tgt !== null ? String(tgt) : '—';
    if (tgt !== null) {
      const correct = (f ? 1 : 0) === tgt;
      if (!correct) allCorrect = false;
      el(`c-${key}`).textContent = correct ? '✓' : '✗';
      el(`c-${key}`).className   = correct ? 'cell-match' : 'cell-miss';
    } else {
      el(`c-${key}`).textContent = '—';
      el(`c-${key}`).className   = '';
    }
    // Highlight active row
    el(`row-${key}`).className = (i1===x1 && i2===x2) ? 'active-row' : '';
  });

  // Active ring
  el('active-ring').setAttribute('cx', String(x1));
  el('active-ring').setAttribute('cy', String(1 - x2));

  // XOR warning
  if (currentPreset === 'xor' && !allCorrect) {
    el('xor-warning').classList.add('show');
  } else {
    el('xor-warning').classList.remove('show');
  }
}

function updateBoundary(w1, w2, bias) {
  // Data point colours
  const pts = [['00',0,0],['10',1,0],['01',0,1],['11',1,1]];
  const targets = currentPreset ? PRESETS[currentPreset].targets : null;

  pts.forEach(([key, px, py]) => {
    const { fires } = compute(px, py);
    const tgt = targets ? targets[key] : null;
    let fill;
    if (tgt === null) fill = '#6ec3d9';          // no preset: teal
    else if (fires && tgt === 1) fill = '#3dbfa0'; // correct fire: mint
    else if (!fires && tgt === 0) fill = '#3dbfa0'; // correct no-fire: mint
    else fill = '#c94a4a';                           // error: rose

    const circle = el(`pt-${key}`);
    circle.setAttribute('fill', fill);
    // SVG y-axis is flipped (0 at top); we want (0,0) at bottom-left
    circle.setAttribute('cx', String(px));
    circle.setAttribute('cy', String(1 - py));  // flip y
  });

  // Boundary line: w1*x1 + w2*x2 + bias = 0 → x2 = -(w1*x1+bias)/w2
  // We draw it in SVG coords (y flipped)
  const lineEl = el('boundary-line');
  if (Math.abs(w2) > 0.001) {
    const x1_svg = -0.5, x2_svg = 1.5;
    const y1_math = -(w1 * x1_svg + bias) / w2;
    const y2_math = -(w1 * x2_svg + bias) / w2;
    // Flip y for SVG
    lineEl.setAttribute('x1', String(x1_svg));
    lineEl.setAttribute('y1', String(1 - y1_math));
    lineEl.setAttribute('x2', String(x2_svg));
    lineEl.setAttribute('y2', String(1 - y2_math));
    lineEl.setAttribute('opacity', '0.9');
  } else {
    // Vertical boundary: x1 = -bias/w1
    if (Math.abs(w1) > 0.001) {
      const xv = -bias / w1;
      lineEl.setAttribute('x1', String(xv));
      lineEl.setAttribute('y1', '-0.5');
      lineEl.setAttribute('x2', String(xv));
      lineEl.setAttribute('y2', '1.5');
      lineEl.setAttribute('opacity', '0.9');
    } else {
      lineEl.setAttribute('opacity', '0');
    }
  }
}

/* ─── Event listeners ───────────────── */
el('btn-x1').addEventListener('click', () => {
  x1 = 1 - x1;
  el('btn-x1').textContent  = String(x1);
  el('btn-x1').className    = x1 ? 'toggle-btn on' : 'toggle-btn';
  update();
});
el('btn-x2').addEventListener('click', () => {
  x2 = 1 - x2;
  el('btn-x2').textContent  = String(x2);
  el('btn-x2').className    = x2 ? 'toggle-btn on' : 'toggle-btn';
  update();
});
['slider-w1','slider-w2','slider-bias'].forEach(id => {
  el(id).addEventListener('input', update);
});
document.querySelectorAll('.preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const p = btn.dataset.preset;
    currentPreset = p;
    const cfg = PRESETS[p];
    el('slider-w1').value   = cfg.w1;
    el('slider-w2').value   = cfg.w2;
    el('slider-bias').value = cfg.b;
    update();
  });
});


document.querySelector('[data-preset="and"]').click();
