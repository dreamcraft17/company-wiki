/**
 * Generate shareable DOCX for 2026-11-20 Accurate comparison decision.
 * Author: Dozer
 */
import { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType } from 'docx';
import { writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, '..', '2026-11-20_decision.docx');

const navy = '071A3E';
const border = { style: BorderStyle.SINGLE, size: 4, color: 'D9E1EA' };
const borders = { top: border, bottom: border, left: border, right: border };
const cell = (text, opts = {}) =>
  new TableCell({
    borders,
    width: { size: opts.w || 2340, type: WidthType.DXA },
    shading: opts.header ? { type: ShadingType.CLEAR, fill: navy } : undefined,
    children: [
      new Paragraph({
        children: [
          new TextRun({
            text,
            font: 'Arial',
            size: opts.header ? 18 : 18,
            bold: !!opts.header || !!opts.bold,
            color: opts.header ? 'FFFFFF' : '1A1A1A',
          }),
        ],
      }),
    ],
  });

const p = (text, extra = {}) =>
  new Paragraph({
    spacing: { after: 120 },
    ...extra,
    children: [new TextRun({ text, font: 'Arial', size: 22, ...extra.run })],
  });

const h1 = (text) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 280, after: 140 },
    children: [new TextRun({ text, font: 'Arial', size: 32, bold: true, color: navy })],
  });

const h2 = (text) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 120 },
    children: [new TextRun({ text, font: 'Arial', size: 26, bold: true, color: navy })],
  });

const bullet = (text) =>
  new Paragraph({
    spacing: { after: 80 },
    numbering: { reference: 'bullets', level: 0 },
    children: [new TextRun({ text, font: 'Arial', size: 22 })],
  });

const doc = new Document({
  creator: 'Dozer',
  title: 'dnFinance vs Accurate.id — Decision 2026-11-20',
  description: 'Deep-research refresh: feature readiness to compete with Accurate Online',
  styles: {
    default: {
      document: { styles: [{ id: 'Normal', run: { font: 'Arial', size: 22 } }] },
      heading1: {
        run: { font: 'Arial', size: 32, bold: true, color: navy },
        paragraph: { spacing: { before: 280, after: 140 }, keepNext: true },
      },
      heading2: {
        run: { font: 'Arial', size: 26, bold: true, color: navy },
        paragraph: { spacing: { before: 240, after: 120 }, keepNext: true },
      },
    },
  },
  numbering: {
    config: [
      {
        reference: 'bullets',
        levels: [
          {
            level: 0,
            format: 'bullet',
            text: '•',
            alignment: 'left',
            style: { paragraph: { indent: { left: 720, hanging: 360 } } },
          },
        ],
      },
    ],
  },
  sections: [
    {
      properties: {
        page: { margin: { top: 1080, bottom: 1080, left: 1080, right: 1080 } },
      },
      children: [
        new Paragraph({
          spacing: { after: 80 },
          children: [new TextRun({ text: 'DN Tech · dnFinance', font: 'Arial', size: 18, color: '52647C' })],
        }),
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({
              text: 'dnFinance vs Accurate.id — siap bersaing belum?',
              font: 'Arial',
              size: 40,
              bold: true,
              color: navy,
            }),
          ],
        }),
        p('Author: Dozer · Date: 2026-11-20 · Genre: decision (deep-research refresh)'),
        p('Folder: company-wiki/docs/products/dnFinance/docs/research/accurate-comparison/'),

        h1('TL;DR'),
        p(
          'Belum siap head-to-head menggantikan Accurate Online. Accurate tetap unggul di ekosistem hidup (bank feed, SmartLink Tax/POS/e-commerce, 200+ laporan, manufaktur). dnFinance sudah jauh lebih dekat di core dibanding wiki Agustus: bank CSV+rekonsiliasi, aset tetap+GL, period close, dan warehouse sudah ada di kode.',
        ),
        p(
          'Keputusan: jangan jual sebagai Accurate clone. Jual wedge “tutup buku lebih cepat untuk tim kecil,” sambil menutup trust produksi dan mendalami bank/tax yang masih Accurate-UI belum Accurate-ops.',
        ),

        h1('Verdict'),
        p(
          'Fitur inti sudah lebih dari cukup untuk mulai bersaing di ceruk tutup-buku tim kecil. Fitur belum cukup untuk menyatakan siap menggantikan Accurate Online secara umum.',
          { run: { bold: true } },
        ),

        h1('Hypotheses'),
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [1200, 5160, 3000],
          rows: [
            new TableRow({
              children: [cell('ID', { header: true, w: 1200 }), cell('Hypothesis', { header: true, w: 5160 }), cell('Verdict', { header: true, w: 3000 })],
            }),
            new TableRow({
              children: [
                cell('H1', { w: 1200, bold: true }),
                cell('Accurate still leads on ecosystem breadth', { w: 5160 }),
                cell('Confirmed', { w: 3000 }),
              ],
            }),
            new TableRow({
              children: [
                cell('H2', { w: 1200, bold: true }),
                cell('dnFinance core accounting remains credible', { w: 5160 }),
                cell('Confirmed & strengthened', { w: 3000 }),
              ],
            }),
            new TableRow({
              children: [
                cell('H3', { w: 1200, bold: true }),
                cell('Best strategy is wedge, not ERP clone', { w: 5160 }),
                cell('Supported (needs interviews)', { w: 3000 }),
              ],
            }),
            new TableRow({
              children: [
                cell('H4', { w: 1200, bold: true }),
                cell('Oct P0 gaps (bank/FA/close) still empty', { w: 5160 }),
                cell('Partially falsified — code exists', { w: 3000 }),
              ],
            }),
          ],
        }),

        h1('Readiness matrix (selected)'),
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          columnWidths: [2340, 3510, 3510],
          rows: [
            new TableRow({
              children: [
                cell('Area', { header: true, w: 2340 }),
                cell('dnFinance code', { header: true, w: 3510 }),
                cell('Compete?', { header: true, w: 3510 }),
              ],
            }),
            new TableRow({
              children: [
                cell('GL / AR-AP / approvals', { w: 2340 }),
                cell('Strong', { w: 3510 }),
                cell('Yes (core)', { w: 3510 }),
              ],
            }),
            new TableRow({
              children: [
                cell('Bank', { w: 2340 }),
                cell('CSV + match; no live feed', { w: 3510 }),
                cell('Not yet', { w: 3510 }),
              ],
            }),
            new TableRow({
              children: [
                cell('Fixed assets', { w: 2340 }),
                cell('Near SMB parity + real GL', { w: 3510 }),
                cell('Approaching', { w: 3510 }),
              ],
            }),
            new TableRow({
              children: [
                cell('Period close', { w: 2340 }),
                cell('Implemented', { w: 3510 }),
                cell('Yes (basic)', { w: 3510 }),
              ],
            }),
            new TableRow({
              children: [
                cell('POS / mfg / live tax', { w: 2340 }),
                cell('Stub / light / CSV only', { w: 3510 }),
                cell('No', { w: 3510 }),
              ],
            }),
            new TableRow({
              children: [
                cell('Prod platform', { w: 2340 }),
                cell('JSON + conditional infra', { w: 3510 }),
                cell('Trust gap remains', { w: 3510 }),
              ],
            }),
          ],
        }),

        h1('Do / Don’t'),
        h2('Win now'),
        bullet('Formal books for 1–3 finance users through period close'),
        bullet('Fixed-asset SMB path that posts depreciation to GL'),
        bullet('Honest CSV bank reconcile (not marketed as live Accurate sync)'),
        bullet('Message: Tutup buku lebih cepat, tanpa harus jadi ahli akuntansi'),
        h2('Do not claim yet'),
        bullet('Live bank sync / SmartLink-class e-Banking'),
        bullet('Live DJP / SmartLink Tax filing'),
        bullet('POS / marketplace production sync'),
        bullet('200+ reports or manufacturing/ERP parity'),

        h1('P0 next'),
        bullet('Regenerate FEATURE-CATALOG from code (wiki Aug is stale)'),
        bullet('Normalized Postgres for bank + FA + GL'),
        bullet('Observable email/queue; real staging secrets'),
        bullet('Period-close lock/audit hardened end-to-end'),

        h1('Adversarial notes'),
        bullet('Code ≠ ready to sell: file stores + no live bank/tax + no task-success evidence'),
        bullet('Adding FA/bank menus without simplifying IA recreates Accurate complexity trap'),
        bullet('Stable Accurate price ≠ automatic undercut window without trust/proof'),
        bullet('Single academic UMKM case ≠ prevalence; interviews still required'),

        h1('Sources (this refresh)'),
        bullet('accurate.id/harga/ — Source 13'),
        bullet('accurate.id/fitur/ — Source 14'),
        bullet('akuntansiterbaik.com Accurate review — Source 15'),
        bullet('dnFinance bank + fixed-assets code audit — Source 16'),
        bullet('NSAFE 2025 Accurate UMKM case — Source 17'),
        bullet('Prior pack: 2026-10-24_decision.md + F1–F3'),

        h1('Audit'),
        p('Queries: 4 searches + 3 fetches (1 timeout) + 1 code explore. New sources saved: 5. Routing: deep-research update; research-finance skipped.'),
      ],
    },
  ],
});

const buf = await Packer.toBuffer(doc);
writeFileSync(outPath, buf);
console.log('Wrote', outPath);
