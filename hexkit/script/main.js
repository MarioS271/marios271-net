const ALIGNMENTS = [
    { size: 4n, name: '4 B', note: 'int / pointer minimum' },
    { size: 8n, name: '8 B', note: 'double / 64-bit pointer' },
    { size: 16n, name: '16 B', note: 'SSE / NEON SIMD' },
    { size: 32n, name: '32 B', note: 'AVX' },
    { size: 64n, name: '64 B', note: 'cache line (x86 / most ARM)' },
    { size: 128n, name: '128 B', note: 'cache line (some ARM cores)' },
    { size: 512n, name: '512 B', note: 'disk sector' },
    { size: 4096n, name: '4 KiB', note: 'page frame' },
];

const MAX64 = (1n << 64n) - 1n;

function parseInput(raw) {
    const str = raw.trim();
    if (!str) return { value: null, format: null, error: null };

    try {
        let value, format;
        if (/^0[xX]/.test(str)) {
            value = BigInt(str); format = 'hexadecimal';
        } else if (/^0[bB]/.test(str)) {
            value = BigInt(str); format = 'binary';
        } else if (/^0[oO]/.test(str)) {
            value = BigInt(str); format = 'octal';
        } else {
            value = BigInt(str); format = 'decimal';
        }

        if (value < 0n) return { value: null, format: null, error: 'Negative values are not supported' };

        let warning = null;
        if (value > MAX64) { value = MAX64; warning = 'clamped to 64 bits'; }

        return { value, format, error: null, warning };
    } catch {
        return { value: null, format: null, error: 'Invalid input' };
    }
}

function getBitWidth(n) {
    if (n <= 0xFFn) return 8;
    if (n <= 0xFFFFn) return 16;
    if (n <= 0xFFFFFFFFn) return 32;
    return 64;
}

function fmtDecimal(n) {
    const s = n.toString(10);
    let out = '';
    for (let i = 0; i < s.length; i++) {
        if (i > 0 && (s.length - i) % 3 === 0) out += ' ';
        out += s[i];
    }
    return out;
}

function fmtHex(n, bits) {
    const s = n.toString(16).toUpperCase().padStart(bits / 4, '0');
    const parts = [];
    for (let i = 0; i < s.length; i += 4) parts.push(s.slice(i, i + 4));
    return '0x' + parts.join(' ');
}

function fmtBinary(n, bits) {
    const s = n.toString(2).padStart(bits, '0');
    const parts = [];
    for (let i = 0; i < s.length; i += 8) parts.push(s.slice(i, i + 8));
    return '0b ' + parts.join(' ');
}

function renderBits(n, bits) {
    const grid = document.getElementById('hk-bits-grid');
    grid.innerHTML = '';
    const s = n.toString(2).padStart(bits, '0');

    for (let b = 0; b < bits / 8; b++) {
        const group = document.createElement('div');
        group.className = 'hk-byte-group';

        for (let i = 0; i < 8; i++) {
            const charIdx = b * 8 + i;
            const bitVal = s[charIdx];
            const bitIndex = bits - 1 - charIdx;

            const wrap = document.createElement('div');
            wrap.className = 'hk-bit-wrap';

            const box = document.createElement('div');
            box.className = 'hk-bit-box' + (bitVal === '1' ? ' set' : '');
            box.textContent = bitVal;

            const idx = document.createElement('div');
            idx.className = 'hk-bit-index';
            idx.textContent = bitIndex;

            wrap.appendChild(box);
            wrap.appendChild(idx);
            group.appendChild(wrap);
        }
        grid.appendChild(group);
    }
}

function renderAlignment(n) {
    const table = document.getElementById('hk-align-table');
    table.innerHTML = '';

    const startAddr = n >= 16n ? n - 16n : 0n;

    for (const align of ALIGNMENTS) {
        const offset = n % align.size;
        const isAligned = offset === 0n;

        const row = document.createElement('div');
        row.className = 'hk-align-row';

        const header = document.createElement('div');
        header.className = 'hk-align-row-header';

        const nameWrap = document.createElement('div');
        nameWrap.className = 'hk-align-row-name';
        nameWrap.innerHTML = `<span>${align.name}</span><span class="hk-align-row-note">${align.note}</span>`;

        const badge = document.createElement('span');
        badge.className = 'hk-badge ' + (isAligned ? 'aligned' : 'unaligned');
        badge.textContent = isAligned ? 'aligned' : `off by 0x${offset.toString(16)}`;

        header.appendChild(nameWrap);
        header.appendChild(badge);
        row.appendChild(header);

        const cells = document.createElement('div');
        cells.className = 'hk-align-cells';

        for (let i = 0; i < 32; i++) {
            const addr = startAddr + BigInt(i);
            const isBoundary = addr % align.size === 0n;
            const isYour = addr === n;

            let cellClass = '';
            if (isYour && isAligned) cellClass = 'hk-cell-you-aligned';
            else if (isYour) cellClass = 'hk-cell-you-unaligned';
            else if (isBoundary) cellClass = 'hk-cell-boundary';

            const cellWrap = document.createElement('div');
            cellWrap.className = 'hk-cell-wrap';

            const box = document.createElement('div');
            box.className = 'hk-cell-box' + (cellClass ? ' ' + cellClass : '');

            const label = document.createElement('div');
            label.className = 'hk-cell-label';
            if (isBoundary) label.textContent = '0x' + addr.toString(16);

            cellWrap.appendChild(box);
            cellWrap.appendChild(label);
            cells.appendChild(cellWrap);
        }

        row.appendChild(cells);
        table.appendChild(row);
    }
}

function clearOutput() {
    document.getElementById('hk-dec').textContent = '';
    document.getElementById('hk-hex').textContent = '';
    document.getElementById('hk-bin').textContent = '';
    document.getElementById('hk-bits-grid').innerHTML = '';
    document.getElementById('hk-align-table').innerHTML = '';
}

function update(n) {
    const bits = getBitWidth(n);
    document.getElementById('hk-dec').textContent = fmtDecimal(n);
    document.getElementById('hk-hex').textContent = fmtHex(n, bits);
    document.getElementById('hk-bin').textContent = fmtBinary(n, bits);
    renderBits(n, bits);
    renderAlignment(n);
}

document.getElementById('hk-input').addEventListener('input', e => {
    const raw = e.target.value;
    const hint = document.getElementById('hk-hint');

    if (!raw.trim()) {
        hint.textContent = 'Enter a number to inspect';
        hint.className = 'hk-hint';
        clearOutput();
        return;
    }

    const { value, format, error, warning } = parseInput(raw);

    if (error) {
        hint.textContent = error;
        hint.className = 'hk-hint error';
        clearOutput();
        return;
    }

    hint.textContent = `Detected: ${format} = ${value.toString(10)}` + (warning ? ` (${warning})` : '');
    hint.className = 'hk-hint';
    update(value);
});

clearOutput();

function switchTab(name) {
    document.querySelectorAll('.tab').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('section[id^="tab-"]').forEach(sec => { sec.style.display = 'none'; });
    document.querySelector(`.tab[onclick="switchTab('${name}')"]`).classList.add('active');
    document.getElementById('tab-' + name).style.display = '';
}

const UNIT_MULTIPLIERS = {
    'b': 1n,
    'kb': 1000n,
    'mb': 1000000n,
    'gb': 1000000000n,
    'tb': 1000000000000n,
    'kib': 1024n,
    'mib': 1048576n,
    'gib': 1073741824n,
    'tib': 1099511627776n,
};

const IEC_UNITS = [
    { name: 'TiB', size: 1099511627776n },
    { name: 'GiB', size: 1073741824n },
    { name: 'MiB', size: 1048576n },
    { name: 'KiB', size: 1024n },
    { name: 'B', size: 1n },
];

const SI_UNITS = [
    { name: 'TB', size: 1000000000000n },
    { name: 'GB', size: 1000000000n },
    { name: 'MB', size: 1000000n },
    { name: 'KB', size: 1000n },
    { name: 'B', size: 1n },
];


function parseUcInput(raw) {
    const str = raw.trim();
    if (!str) return { bytes: null, error: null };
    const match = str.match(/^(0[xX][0-9a-fA-F]+|0[bB][01]+|0[oO][0-7]+|\d+)\s*([A-Za-z]*)$/);
    if (!match) return { bytes: null, error: 'Invalid input' };
    const unitKey = match[2].toLowerCase() || 'b';
    const multiplier = UNIT_MULTIPLIERS[unitKey];
    if (multiplier === undefined) return { bytes: null, error: `Unknown unit: ${match[2]}` };
    try {
        const num = BigInt(match[1]);
        if (num < 0n) return { bytes: null, error: 'Negative values not supported' };
        return { bytes: num * multiplier, error: null };
    } catch {
        return { bytes: null, error: 'Invalid number' };
    }
}

function fmtUnderscoreDec(n) {
    const s = n.toString();
    let out = '';
    for (let i = 0; i < s.length; i++) {
        if (i > 0 && (s.length - i) % 3 === 0) out += ' ';
        out += s[i];
    }
    return out;
}

function fmtUcHex(n) {
    const s = n.toString(16).toUpperCase();
    const padLen = Math.ceil(Math.max(s.length, 4) / 4) * 4;
    const padded = s.padStart(padLen, '0');
    const parts = [];
    for (let i = 0; i < padded.length; i += 4) parts.push(padded.slice(i, i + 4));
    return '0x' + parts.join(' ');
}

function fmtUnitValue(bytes, unitSize) {
    if (bytes % unitSize === 0n) return fmtUnderscoreDec(bytes / unitSize);
    const val = Number(bytes) / Number(unitSize);
    const prec = val.toPrecision(6);
    if (prec.includes('e') || prec.includes('E')) return prec;
    const trimmed = prec.replace(/\.?0+$/, '');
    const dotIdx = trimmed.indexOf('.');
    const intPart = dotIdx >= 0 ? trimmed.slice(0, dotIdx) : trimmed;
    const fracPart = dotIdx >= 0 ? trimmed.slice(dotIdx) : '';
    if (intPart.length > 3) {
        let out = '';
        for (let i = 0; i < intPart.length; i++) {
            if (i > 0 && (intPart.length - i) % 3 === 0) out += ' ';
            out += intPart[i];
        }
        return out + fracPart;
    }
    return trimmed;
}

function findHighlightIdx(bytes, units) {
    for (let i = 0; i < units.length; i++) {
        if (bytes % units[i].size === 0n && bytes >= units[i].size) return i;
    }
    for (let i = 0; i < units.length; i++) {
        if (bytes >= units[i].size) return i;
    }
    return units.length - 1;
}

function renderUnitTable(containerId, bytes, units) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    const hlIdx = findHighlightIdx(bytes, units);
    units.forEach(({ name, size }, i) => {
        const row = document.createElement('div');
        row.className = 'uc-unit-row' + (i === hlIdx ? ' highlight' : '');
        const nameEl = document.createElement('div');
        nameEl.className = 'uc-unit-name';
        nameEl.textContent = name;
        const valueEl = document.createElement('div');
        valueEl.className = 'uc-unit-value';
        valueEl.textContent = fmtUnitValue(bytes, size) + ' ' + name;
        row.appendChild(nameEl);
        row.appendChild(valueEl);
        container.appendChild(row);
    });
}

function isPow2(n) {
    return n > 0n && (n & (n - 1n)) === 0n;
}

function bigIntLog2(n) {
    let e = 0n, v = n >> 1n;
    while (v > 0n) { v >>= 1n; e++; }
    return e;
}

function renderKernelCards(bytes) {
    const container = document.getElementById('uc-kernel-cards');
    container.innerHTML = '';
    const PAGE = 4096n, HUGE = 2097152n;
    const pages = bytes / PAGE, pageRem = bytes % PAGE;
    const hugePgs = bytes / HUGE, hugeRem = bytes % HUGE;
    const pow2 = isPow2(bytes);
    const pageAligned = pageRem === 0n, hugeAligned = hugeRem === 0n;

    const defs = [
        {
            label: '4 KiB pages',
            text: fmtUnderscoreDec(pages) + ' ' + (pages === 1n ? 'page' : 'pages') +
                  (pageRem ? ' + ' + fmtUnderscoreDec(pageRem) + ' B' : ''),
        },
        {
            label: '2 MiB huge pages',
            text: fmtUnderscoreDec(hugePgs) + ' ' + (hugePgs === 1n ? 'huge page' : 'huge pages') +
                  (hugeRem ? ' + ' + fmtUnderscoreDec(hugeRem) + ' B' : ''),
        },
        {
            label: 'Power of 2?',
            badge: pow2 ? 'yes' : 'no',
            html: pow2 ? `Yes, 2<sup>${bigIntLog2(bytes)}</sup>` : 'No',
        },
        {
            label: 'Page aligned?',
            badge: pageAligned ? 'yes' : 'no',
            html: pageAligned ? 'Yes' : 'No',
        },
        {
            label: 'Huge page aligned?',
            badge: hugeAligned ? 'yes' : 'no',
            html: hugeAligned ? 'Yes' : 'No',
        },
    ];

    for (const def of defs) {
        const card = document.createElement('div');
        card.className = 'hk-card';
        const lbl = document.createElement('div');
        lbl.className = 'hk-card-label';
        lbl.textContent = def.label;
        const val = document.createElement('div');
        val.className = 'hk-card-value';
        if (def.badge) {
            const badge = document.createElement('span');
            badge.className = 'hk-badge ' + (def.badge === 'yes' ? 'aligned' : 'unaligned');
            badge.innerHTML = def.html;
            val.appendChild(badge);
        } else {
            val.textContent = def.text;
        }
        card.appendChild(lbl);
        card.appendChild(val);
        container.appendChild(card);
    }
}


function ucUpdate(bytes) {
    document.getElementById('uc-dec').textContent = fmtUnderscoreDec(bytes);
    document.getElementById('uc-hex').textContent = fmtUcHex(bytes);
    ['uc-iec-section', 'uc-si-section', 'uc-kernel-section'].forEach(id => {
        document.getElementById(id).style.display = '';
    });
    renderUnitTable('uc-iec-table', bytes, IEC_UNITS);
    renderUnitTable('uc-si-table', bytes, SI_UNITS);
    renderKernelCards(bytes);
}

function ucClear() {
    document.getElementById('uc-dec').textContent = '';
    document.getElementById('uc-hex').textContent = '';
    ['uc-iec-section', 'uc-si-section', 'uc-kernel-section'].forEach(id => {
        document.getElementById(id).style.display = 'none';
    });
}

document.getElementById('uc-input').addEventListener('input', e => {
    const raw = e.target.value;
    const hint = document.getElementById('uc-hint');
    if (!raw.trim()) {
        hint.textContent = 'Enter a size like 2 MiB, 512 MB, 0x8000 KiB';
        hint.className = 'hk-hint';
        ucClear();
        return;
    }
    const { bytes, error } = parseUcInput(raw);
    if (error) {
        hint.textContent = error;
        hint.className = 'hk-hint error';
        ucClear();
        return;
    }
    hint.textContent = fmtUnderscoreDec(bytes) + ' bytes';
    hint.className = 'hk-hint';
    ucUpdate(bytes);
});

ucClear();
