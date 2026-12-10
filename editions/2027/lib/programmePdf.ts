/**
 * A small PDF writer for "my programme": the sessions a visitor picked, by day and time, on A4 pages.
 * It writes the file by hand (two built-in fonts, text and thin rules) so the site needs no PDF library.
 * Text is encoded as WinAnsi, which covers English and French.
 */

export type PdfRow = { time: string; title: string; details: string[] };
export type PdfDay = { heading: string; rows: PdfRow[] };
export type PdfDoc = { title: string; subtitle: string; days: PdfDay[]; footer: string; page: (n: number, total: number) => string };

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 48;
const TIME_COL = 86;
const TEXT_X = MARGIN + TIME_COL;
const TEXT_W = PAGE_W - MARGIN - TEXT_X;

/** Helvetica advance widths for the printable ASCII range (32 to 126), in thousandths of the font size. */
const WIDTHS = [
  278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584,
  584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278,
  278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500,
  500, 334, 260, 334, 584,
];

/** Characters outside Latin-1 that WinAnsi still has, with their byte. */
const WIN_ANSI: Record<string, number> = {
  '€': 0x80, '…': 0x85, 'Œ': 0x8c, '‘': 0x91, '’': 0x92, '“': 0x93, '”': 0x94, '•': 0x95, '–': 0x96, '—': 0x97, 'œ': 0x9c,
};

function byteOf(char: string) {
  const mapped = WIN_ANSI[char];
  if (mapped) return mapped;
  const code = char.codePointAt(0) ?? 63;
  if (code === 0xa0 || code === 0x202f || code === 0x2009) return 32; // non-breaking and thin spaces
  return (code >= 32 && code <= 126) || (code >= 0xa1 && code <= 0xff) ? code : 63;
}

/** A PDF hex string: no escaping needed, and the file stays plain ASCII so byte offsets equal string lengths. */
const hex = (text: string) => `<${[...text.normalize('NFC')].map((c) => byteOf(c).toString(16).padStart(2, '0')).join('')}>`;

function widthOf(text: string, size: number, bold: boolean) {
  let units = 0;
  for (const char of text.normalize('NFC')) {
    // an accented letter is as wide as its base letter
    const base = char.normalize('NFD')[0];
    const code = base.codePointAt(0) ?? 0;
    units += code >= 32 && code <= 126 ? WIDTHS[code - 32] : 556;
  }
  // the bold face runs wider than the regular one; 8% covers it with room to spare
  return (units / 1000) * size * (bold ? 1.08 : 1);
}

function wrap(text: string, size: number, bold: boolean, max: number) {
  const lines: string[] = [];
  let line = '';
  for (const word of text.trim().split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && widthOf(next, size, bold) > max) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

const n = (value: number) => value.toFixed(2).replace(/\.?0+$/, '');
const NAVY = '0.098 0.149 0.298';
const SLATE = '0.33 0.40 0.47';
const RULE = '0.80 0.82 0.86';

export function buildProgrammePdf(doc: PdfDoc): Uint8Array {
  const pages: string[][] = [];
  let ops: string[] = [];
  let y = 0;

  const text = (x: number, size: number, bold: boolean, colour: string, value: string) =>
    ops.push(`BT /${bold ? 'F2' : 'F1'} ${n(size)} Tf ${colour} rg ${n(x)} ${n(y)} Td ${hex(value)} Tj ET`);
  const rule = (weight: number, colour: string) => ops.push(`${colour} RG ${n(weight)} w ${n(MARGIN)} ${n(y)} m ${n(PAGE_W - MARGIN)} ${n(y)} l S`);

  const newPage = () => {
    ops = [];
    pages.push(ops);
    y = PAGE_H - MARGIN - 8;
    text(MARGIN, 9, true, SLATE, doc.subtitle);
    y -= 14;
    rule(0.6, RULE);
    y -= 26;
  };
  const room = (needed: number) => {
    if (y - needed < MARGIN + 28) newPage();
  };

  newPage();
  for (const line of wrap(doc.title, 24, true, PAGE_W - 2 * MARGIN)) {
    y -= 4;
    text(MARGIN, 24, true, NAVY, line);
    y -= 26;
  }
  y -= 6;

  for (const day of doc.days) {
    const first = day.rows[0];
    const firstHeight = first ? wrap(first.title, 11.5, true, TEXT_W).length * 15 + first.details.length * 13 + 16 : 0;
    room(34 + firstHeight);
    y -= 10;
    text(MARGIN, 14, true, NAVY, day.heading);
    y -= 9;
    rule(1.1, NAVY);
    y -= 20;

    for (const row of day.rows) {
      const titleLines = wrap(row.title, 11.5, true, TEXT_W);
      const detailLines = row.details.flatMap((detail) => wrap(detail, 9.5, false, TEXT_W));
      room(titleLines.length * 15 + detailLines.length * 13 + 12);
      text(MARGIN, 10.5, true, NAVY, row.time);
      for (const line of titleLines) {
        text(TEXT_X, 11.5, true, NAVY, line);
        y -= 15;
      }
      for (const line of detailLines) {
        text(TEXT_X, 9.5, false, SLATE, line);
        y -= 13;
      }
      y -= 4;
      rule(0.4, RULE);
      y -= 16;
    }
    y -= 6;
  }

  pages.forEach((page, index) => {
    ops = page;
    y = MARGIN - 8;
    text(MARGIN, 8.5, false, SLATE, doc.footer);
    const label = doc.page(index + 1, pages.length);
    text(PAGE_W - MARGIN - widthOf(label, 8.5, false), 8.5, false, SLATE, label);
  });

  // ——— the file: catalog, page tree, two fonts, then a content stream and a page object per page ———
  const objects: string[] = [];
  const kids = pages.map((_, index) => `${6 + index * 2} 0 R`).join(' ');
  objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  objects[2] = `<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>`;
  objects[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  objects[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
  pages.forEach((page, index) => {
    const stream = page.join('\n');
    objects[5 + index * 2] = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
    objects[6 + index * 2] =
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${n(PAGE_W)} ${n(PAGE_H)}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${5 + index * 2} 0 R >>`;
  });

  let file = '%PDF-1.4\n';
  const offsets: number[] = [];
  for (let id = 1; id < objects.length; id += 1) {
    offsets[id] = file.length;
    file += `${id} 0 obj\n${objects[id]}\nendobj\n`;
  }
  const xref = file.length;
  file += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let id = 1; id < objects.length; id += 1) file += `${String(offsets[id]).padStart(10, '0')} 00000 n \n`;
  file += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;

  const bytes = new Uint8Array(file.length);
  for (let i = 0; i < file.length; i += 1) bytes[i] = file.charCodeAt(i);
  return bytes;
}
