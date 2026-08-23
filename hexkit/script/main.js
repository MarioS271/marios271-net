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
    document.getElementById('hk-dec').textContent = '—';
    document.getElementById('hk-hex').textContent = '—';
    document.getElementById('hk-bin').textContent = '—';
    document.getElementById('hk-bits-grid').innerHTML = '<span class="hk-empty">—</span>';
    document.getElementById('hk-align-table').innerHTML = '<span class="hk-empty">—</span>';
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
