/* ==================== TAB NAVIGATION ==================== */
function openTab(tabId, btnElement) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));

    const target = document.getElementById(tabId);
    if (target) target.classList.add('active');
    if (btnElement) btnElement.classList.add('active');
}

/* ==================== TAB 1: 2x2 DICHOTOMOUS ==================== */
function preset2x2(type) {
    const presets = {
        positive: [40, 10, 15, 35],
        negative: [10, 40, 35, 15],
        independent: [25, 25, 25, 25],
        perfect_pos: [45, 0, 15, 40],
        perfect_neg: [0, 45, 40, 15]
    };
    const [ab, aBeta, alphaB, alphaBeta] = presets[type] || presets.positive;
    document.getElementById('ab').value = ab;
    document.getElementById('a_beta').value = aBeta;
    document.getElementById('alpha_b').value = alphaB;
    document.getElementById('alpha_beta').value = alphaBeta;
    calc2x2();
}

function calc2x2() {
    const ab = Math.max(0, parseFloat(document.getElementById('ab').value) || 0);
    const aBeta = Math.max(0, parseFloat(document.getElementById('a_beta').value) || 0);
    const alphaB = Math.max(0, parseFloat(document.getElementById('alpha_b').value) || 0);
    const alphaBeta = Math.max(0, parseFloat(document.getElementById('alpha_beta').value) || 0);

    const totalA = ab + aBeta;
    const totalAlpha = alphaB + alphaBeta;
    const totalB = ab + alphaB;
    const totalBeta = aBeta + alphaBeta;
    const N = totalA + totalAlpha;

    document.getElementById('total_a').textContent = `(A) = ${totalA}`;
    document.getElementById('total_alpha').textContent = `(α) = ${totalAlpha}`;
    document.getElementById('total_b').textContent = `(B) = ${totalB}`;
    document.getElementById('total_beta').textContent = `(β) = ${totalBeta}`;
    document.getElementById('grand_total').textContent = `N = ${N}`;

    document.getElementById('prop_a').textContent = N > 0 ? `${((totalA / N) * 100).toFixed(1)}%` : '0%';
    document.getElementById('prop_alpha').textContent = N > 0 ? `${((totalAlpha / N) * 100).toFixed(1)}%` : '0%';

    if (N === 0) {
        document.getElementById('obs_ab').textContent = '0';
        document.getElementById('exp_ab').textContent = '0.00';
        document.getElementById('prop_ab').textContent = '0%';
        document.getElementById('prop_abeta').textContent = '0%';
        document.getElementById('yule_q').textContent = '0.0000';
        document.getElementById('yule_y').textContent = '0.0000';
        document.getElementById('q_from_y').textContent = '0.0000';
        return;
    }

    const expAB = (totalA * totalB) / N;
    const pAB = totalB > 0 ? (ab / totalB) * 100 : 0;
    const pABeta = totalBeta > 0 ? (aBeta / totalBeta) * 100 : 0;

    document.getElementById('obs_ab').textContent = ab;
    document.getElementById('exp_ab').textContent = expAB.toFixed(2);
    document.getElementById('prop_ab').textContent = `${pAB.toFixed(2)}%`;
    document.getElementById('prop_abeta').textContent = `${pABeta.toFixed(2)}%`;
    document.getElementById('indep_step').textContent =
        `Expected (AB) = (${totalA} × ${totalB}) / ${N} = ${expAB.toFixed(2)}`;

    const badge = document.getElementById('assoc_type');
    if (Math.abs(ab - expAB) < 1e-6) {
        badge.textContent = 'Independent Attributes';
        badge.style.background = '#e2e8f0';
        badge.style.color = '#334155';
    } else if (ab > expAB) {
        badge.textContent = 'Positively Associated';
        badge.style.background = '#dcfce7';
        badge.style.color = '#166534';
    } else {
        badge.textContent = 'Negatively Associated';
        badge.style.background = '#fee2e2';
        badge.style.color = '#991b1b';
    }

    // Yule's Coefficient Q
    const diag = ab * alphaBeta;
    const offDiag = aBeta * alphaB;
    const qDenom = diag + offDiag;
    const Q = qDenom === 0 ? 0 : (diag - offDiag) / qDenom;

    document.getElementById('yule_q').textContent = Q.toFixed(4);
    document.getElementById('yule_q_desc').textContent = interpretQ(Q);
    document.getElementById('q_step').textContent =
        `Numerator: ${diag} - ${offDiag} = ${diag - offDiag} | Denominator: ${qDenom}`;

    // Coefficient of Colligation Y
    let Y = 0;
    if (diag === 0 && offDiag > 0) {
        Y = -1;
    } else if (offDiag === 0 && diag > 0) {
        Y = 1;
    } else if (diag > 0 && offDiag > 0) {
        const ratio = Math.sqrt(offDiag / diag);
        Y = (1 - ratio) / (1 + ratio);
    }

    const qCheck = (2 * Y) / (1 + Y * Y);
    document.getElementById('yule_y').textContent = Y.toFixed(4);
    document.getElementById('q_from_y').textContent = qCheck.toFixed(4);
    document.getElementById('y_step').textContent =
        (diag > 0 && offDiag > 0)
            ? `√((Aβ)(αB)/(AB)(αβ)) = √(${offDiag}/${diag}) = ${Math.sqrt(offDiag / diag).toFixed(4)}`
            : 'Boundary case (one diagonal product is zero)';
}

function interpretQ(q) {
    if (Math.abs(q - 1) < 1e-6) return 'Perfect Positive Association (Q = +1)';
    if (Math.abs(q + 1) < 1e-6) return 'Perfect Negative Association (Q = -1)';
    if (Math.abs(q) < 1e-6) return 'Independent Attributes (Q = 0)';
    if (q > 0.5) return 'Strong Positive Association';
    if (q > 0) return 'Moderate / Weak Positive Association';
    if (q < -0.5) return 'Strong Negative Association';
    return 'Moderate / Weak Negative Association';
}

/* Missing Frequencies Solver */
function solveMissing2x2() {
    const N = parseFloat(document.getElementById('pos_n').value) || 0;
    const A = parseFloat(document.getElementById('pos_a').value) || 0;
    const B = parseFloat(document.getElementById('pos_b').value) || 0;
    const AB = parseFloat(document.getElementById('pos_ab').value) || 0;

    const alpha = N - A;
    const beta = N - B;
    const aBeta = A - AB;
    const alphaB = B - AB;
    const alphaBeta = N - A - B + AB;

    const items = [
        { label: '(α) = N - (A)', val: alpha },
        { label: '(β) = N - (B)', val: beta },
        { label: '(Aβ) = (A) - (AB)', val: aBeta },
        { label: '(αB) = (B) - (AB)', val: alphaB },
        { label: '(αβ) = N - (A) - (B) + (AB)', val: alphaBeta }
    ];

    const container = document.getElementById('missing-results');
    container.innerHTML = items.map(item => `
        <div class="mini-box">
            <span>${item.label}</span>
            <strong style="color: ${item.val < 0 ? '#dc2626' : '#1d4ed8'}">
                ${item.val}${item.val < 0 ? ' (Inconsistent!)' : ''}
            </strong>
        </div>
    `).join('');
}

function applySolvedToTable() {
    const N = parseFloat(document.getElementById('pos_n').value) || 0;
    const A = parseFloat(document.getElementById('pos_a').value) || 0;
    const B = parseFloat(document.getElementById('pos_b').value) || 0;
    const AB = parseFloat(document.getElementById('pos_ab').value) || 0;

    const aBeta = A - AB;
    const alphaB = B - AB;
    const alphaBeta = N - A - B + AB;

    if (AB < 0 || aBeta < 0 || alphaB < 0 || alphaBeta < 0) {
        alert('Inconsistent frequencies! Every class frequency must be >= 0.');
        return;
    }

    document.getElementById('ab').value = AB;
    document.getElementById('a_beta').value = aBeta;
    document.getElementById('alpha_b').value = alphaB;
    document.getElementById('alpha_beta').value = alphaBeta;
    calc2x2();
}

/* ==================== TAB 2: m x n MANIFOLD ==================== */
function generateMatrix(presetData = null, rowLabels = null, colLabels = null) {
    const rawN = presetData ? presetData.length : parseInt(document.getElementById('rows').value, 10);
    const rawM = presetData ? presetData[0].length : parseInt(document.getElementById('cols').value, 10);

    const n = Math.min(8, Math.max(2, rawN || 3));
    const m = Math.min(8, Math.max(2, rawM || 2));

    document.getElementById('rows').value = n;
    document.getElementById('cols').value = m;

    let html = '<table class="calc-table"><thead><tr><th>Attribute A \\ B</th>';
    for (let j = 0; j < m; j++) {
        const cLabel = colLabels && colLabels[j] ? colLabels[j] : `B${j + 1}`;
        html += `<th>${cLabel}</th>`;
    }
    html += '<th>Row Total</th></tr></thead><tbody>';

    for (let i = 0; i < n; i++) {
        const rLabel = rowLabels && rowLabels[i] ? rowLabels[i] : `A${i + 1}`;
        html += `<tr><th>${rLabel}</th>`;
        for (let j = 0; j < m; j++) {
            const val = presetData ? presetData[i][j] : 10;
            html += `<td><input type="number" class="m-cell" data-r="${i}" data-c="${j}" value="${val}" min="0" oninput="calcManifold()"></td>`;
        }
        html += `<td id="r-tot-${i}" class="total-cell">0</td></tr>`;
    }

    html += '<tr><th>Column Total</th>';
    for (let j = 0; j < m; j++) {
        html += `<td id="c-tot-${j}" class="total-cell">0</td>`;
    }
    html += '<td id="m-grand-total" class="grand-total">0</td></tr></tbody></table>';

    document.getElementById('matrix-container').innerHTML = html;
    calcManifold();
}

function loadExample() {
    const data = [
        [50, 70],
        [35, 30],
        [75, 65],
        [65, 50],
        [35, 20]
    ];
    const rows = ['Illiterate', 'Primary', 'High School', 'Inter', 'Higher than Inter'];
    const cols = ['Male', 'Female'];
    generateMatrix(data, rows, cols);
}

function calcManifold() {
    const n = parseInt(document.getElementById('rows').value, 10) || 2;
    const m = parseInt(document.getElementById('cols').value, 10) || 2;

    const matrix = Array.from({ length: n }, () => Array(m).fill(0));
    const rowTotals = Array(n).fill(0);
    const colTotals = Array(m).fill(0);
    let N = 0;

    document.querySelectorAll('.m-cell').forEach(input => {
        const r = parseInt(input.dataset.r, 10);
        const c = parseInt(input.dataset.c, 10);
        const val = Math.max(0, parseFloat(input.value) || 0);
        if (r < n && c < m) {
            matrix[r][c] = val;
            rowTotals[r] += val;
            colTotals[c] += val;
            N += val;
        }
    });

    for (let i = 0; i < n; i++) document.getElementById(`r-tot-${i}`).textContent = rowTotals[i];
    for (let j = 0; j < m; j++) document.getElementById(`c-tot-${j}`).textContent = colTotals[j];
    document.getElementById('m-grand-total').textContent = N;
    document.getElementById('df_val').textContent = (n - 1) * (m - 1);

    let expHtml = '<table class="calc-table"><thead><tr><th>Row \\ Col</th>';
    for (let j = 0; j < m; j++) expHtml += `<th>Col ${j + 1}</th>`;
    expHtml += '</tr></thead><tbody>';

    let chiSq = 0;
    for (let i = 0; i < n; i++) {
        expHtml += `<tr><th>Row ${i + 1}</th>`;
        for (let j = 0; j < m; j++) {
            const expected = N > 0 ? (rowTotals[i] * colTotals[j]) / N : 0;
            expHtml += `<td>${expected.toFixed(2)}</td>`;
            if (expected > 0) {
                chiSq += Math.pow(matrix[i][j] - expected, 2) / expected;
            }
        }
        expHtml += '</tr>';
    }
    expHtml += '</tbody></table>';
    document.getElementById('expected-matrix-container').innerHTML = expHtml;

    if (N === 0) {
        document.getElementById('chi_sq').textContent = '0.0000';
        document.getElementById('pearson_c').textContent = '0.0000';
        document.getElementById('tschuprow_t').textContent = '0.0000';
        return;
    }

    const pearsonC = Math.sqrt(chiSq / (N + chiSq));
    const denomT = N * Math.sqrt((m - 1) * (n - 1));
    const tschuprowT = denomT > 0 ? Math.sqrt(chiSq / denomT) : 0;

    document.getElementById('chi_sq').textContent = chiSq.toFixed(4);
    document.getElementById('pearson_c').textContent = pearsonC.toFixed(4);
    document.getElementById('tschuprow_t').textContent = tschuprowT.toFixed(4);
}

/* ==================== TAB 3: CLASS FREQUENCIES ==================== */
function nCr(n, r) {
    if (r < 0 || r > n) return 0;
    if (r === 0 || r === n) return 1;
    const k = Math.min(r, n - r);
    let res = 1;
    for (let i = 1; i <= k; i++) res = (res * (n - k + i)) / i;
    return Math.round(res);
}

function calcFrequencies() {
    const nInput = document.getElementById('attr_n');
    const rInput = document.getElementById('order_r');

    const n = Math.min(8, Math.max(1, parseInt(nInput.value, 10) || 1));
    const r = Math.min(n, Math.max(0, parseInt(rInput.value, 10) || 0));

    nInput.value = n;
    rInput.max = n;
    rInput.value = r;

    const comb = nCr(n, r);
    const pow2 = Math.pow(2, r);
    const orderFreq = comb * pow2;
    const ultimateFreq = Math.pow(2, n);
    const totalFreq = Math.pow(3, n);

    document.getElementById('freq_order_val').textContent = orderFreq;
    document.getElementById('freq_order_desc').textContent =
        `For n=${n}, r=${r}: ${comb} × ${pow2} = ${orderFreq}`;

    document.getElementById('freq_ultimate_val').textContent = ultimateFreq;
    document.getElementById('freq_ultimate_desc').textContent =
        `2^${n} = ${ultimateFreq} highest-order frequencies`;

    document.getElementById('freq_total_val').textContent = totalFreq;
    document.getElementById('freq_total_desc').textContent =
        `3^${n} = ${totalFreq} total class frequencies`;

    const sampleSymbols = {
        0: 'N',
        1: '(A), (α), (B), (β), (C), (γ)',
        2: '(AB), (Aβ), (αB), (αβ), (AC), (Aγ), ...',
        3: '(ABC), (ABγ), (AβC), (Aβγ), (αBC), ...'
    };

    let rowsHtml = '';
    for (let k = 0; k <= n; k++) {
        const cVal = nCr(n, k);
        const pVal = Math.pow(2, k);
        const sym = n === 3 ? sampleSymbols[k] : `Order ${k} classes`;
        rowsHtml += `<tr>
            <td><strong>Order ${k}</strong></td>
            <td><sup>${n}</sup>C<sub>${k}</sub> &times; 2<sup>${k}</sup> (${cVal} &times; ${pVal})</td>
            <td><strong>${cVal * pVal}</strong></td>
            <td>${sym}</td>
        </tr>`;
    }
    document.getElementById('order-breakdown-body').innerHTML = rowsHtml;
}

/* ==================== TAB 5: PRACTICE QUIZ ==================== */
const quizData = [
    {
        q: '1. If 4 dichotomously classified attributes are considered, what is the number of ultimate class frequencies?',
        options: ['8', '16', '64', '81'],
        ans: 1,
        exp: 'Ultimate class frequencies = 2^n = 2^4 = 16.'
    },
    {
        q: '2. For n = 4 dichotomous attributes, what is the total number of class frequencies?',
        options: ['16', '32', '64', '81'],
        ans: 3,
        exp: 'Total class frequencies = 3^n = 3^4 = 81.'
    },
    {
        q: '3. Two attributes A and B are independent when:',
        options: ['(AB) > (A)(B)/N', '(AB) = (A)(B)/N', '(AB) < (A)(B)/N', 'Q = +1'],
        ans: 1,
        exp: 'Independence requires (AB) = (A)(B)/N, which gives Q = 0 and Y = 0.'
    },
    {
        q: '4. Which measure of association never attains its upper bound of 1 even when attributes are perfectly associated?',
        options: ["Yule's Coefficient Q", "Coefficient of Colligation Y", "Karl Pearson's Coefficient C", "Tschuprow's Coefficient T"],
        ans: 2,
        exp: "Karl Pearson's C = sqrt(χ² / (N + χ²)) is always strictly less than 1 for finite N."
    },
    {
        q: '5. Qualitative data with more than two categories arranged in ascending/descending order is called:',
        options: ['Binary Data', 'Nominal Data', 'Ordinal Data', 'Dichotomous Data'],
        ans: 2,
        exp: 'Ordinal data has more than two ordered categories (e.g., Illiterate, Primary, High School, Inter).'
    }
];

function renderQuiz() {
    const container = document.getElementById('quiz-container');
    document.getElementById('quiz-score').style.display = 'none';
    container.innerHTML = quizData.map((item, idx) => `
        <div class="quiz-item" id="q-box-${idx}">
            <div class="quiz-q">${item.q}</div>
            ${item.options.map((opt, oIdx) => `
                <label class="quiz-opt">
                    <input type="radio" name="q${idx}" value="${oIdx}"> ${opt}
                </label>
            `).join('')}
            <div class="quiz-feedback" id="q-fb-${idx}"></div>
        </div>
    `).join('');
}

function submitQuiz() {
    let score = 0;
    quizData.forEach((item, idx) => {
        const selected = document.querySelector(`input[name="q${idx}"]:checked`);
        const fb = document.getElementById(`q-fb-${idx}`);
        if (selected && parseInt(selected.value, 10) === item.ans) {
            score++;
            fb.style.color = '#166534';
            fb.textContent = `Correct! ${item.exp}`;
        } else {
            fb.style.color = '#991b1b';
            fb.textContent = `Incorrect. Correct answer: "${item.options[item.ans]}". ${item.exp}`;
        }
    });
    const scoreBadge = document.getElementById('quiz-score');
    scoreBadge.style.display = 'inline-block';
    scoreBadge.textContent = `Score: ${score} / ${quizData.length}`;
}

/* ==================== INITIALIZE ==================== */
window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('ab')) calc2x2();
    if (document.getElementById('pos_n')) solveMissing2x2();
    if (document.getElementById('matrix-container')) loadExample();
    if (document.getElementById('attr_n')) calcFrequencies();
    if (document.getElementById('quiz-container')) renderQuiz();
});