# Hexkit — unit converter tab feature spec

Second tab alongside the existing address inspector.

---

## Tab selector

- Floating pill-style tab bar, horizontally centered at the top of `<main>`
- Two tabs: `address` and `units`
- Floats above the content — `position: sticky; top: 1rem` so it stays visible when scrolling
- Pill background sits on a slightly elevated surface card with a subtle shadow so it lifts off the page
- Active tab has a filled background, inactive is transparent with muted text
- Switching tabs instantly shows/hides the relevant section, no page reload
- Tab selector markup lives inside `<main>`, not in a `<header>` or `<nav>`

Example structure:
```html
<main>
  <div class="tab-bar">
    <button class="tab active" onclick="switchTab('address')">address</button>
    <button class="tab"        onclick="switchTab('units')">units</button>
  </div>

  <section id="tab-address"> ... </section>
  <section id="tab-units"  > ... </section>
</main>
```

---

## Input

Single input line accepting a number followed by a unit:

```
2 MiB
512 MB
0x8000 KiB
0b1000 GiB
4096
```

- Number part: same format detection as the address tab (0x, 0b, 0o, plain decimal)
- Unit part: case-insensitive, space between number and unit is optional
- If no unit given, assume bytes
- Supported units:

| Input accepts | Meaning |
|---|---|
| `B` | bytes |
| `KB` | 1000 bytes |
| `MB` | 1000² bytes |
| `GB` | 1000³ bytes |
| `TB` | 1000⁴ bytes |
| `KiB` | 1024 bytes |
| `MiB` | 1024² bytes |
| `GiB` | 1024³ bytes |
| `TiB` | 1024⁴ bytes |

---

## Section 1 — raw byte count

Two big cards side by side:

- **Bytes (decimal)** — formatted with `_` every 3 digits: `2_097_152`
- **Bytes (hex)** — grouped by 4 with `_`: `0x0020_0000`

---

## Section 2 — binary units (IEC)

Table or card grid showing the value in all binary units:

| Unit | Value |
|---|---|
| TiB | 0.000002 TiB |
| GiB | 0.001953 GiB |
| MiB | 2 MiB |
| KiB | 2_048 KiB |
| B   | 2_097_152 B |

Exact integer values shown without decimals. Non-integer values shown to 6
significant figures. Highlight the row where the value is a whole number (or
the most natural representation).

---

## Section 3 — decimal units (SI)

Same layout as section 2 but SI units:

| Unit | Value |
|---|---|
| TB | 0.000002097 TB |
| GB | 0.002097 GB |
| MB | 2.097 MB |
| KB | 2_097.152 KB |
| B  | 2_097_152 B |

---

## Section 4 — kernel-relevant breakdown

Cards showing derived values useful in kernel/embedded work:

- **4KiB pages** — how many pages this covers: `512 pages`
- **2MiB huge pages** — how many huge pages (if applicable): `1 huge page`
- **Power of 2?** — yes/no badge, if yes show which: `2²¹`
- **Page aligned?** — is the byte count a multiple of 4096
- **Huge page aligned?** — is it a multiple of 2MiB

---

## Section 5 — common equivalents

Only show this if the value maps to something recognisable. Examples:

- `4096 B` → "one 4KiB page"
- `2097152 B` → "one 2MiB huge page"
- `1073741824 B` → "one 1GiB huge page"
- `512 B` → "one disk sector (classic)"
- `4096 B` → "one NAND flash sector"
- `65536 B` → "one 64KiB ARM MMU granule"

---

## Design notes

- Same monospace font and dark mode as address tab
- No external dependencies
- Tab state not persisted (fine, it's a tool not an app)
- Mobile: cards stack to single column