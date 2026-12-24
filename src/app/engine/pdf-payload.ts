/**
 * قراءة بيانات الـ blueprint من ملف PDF طالع من Blueprint.
 *
 * Blueprint بيطبع جوه التقرير سطور مخفية (لون أبيض) بالشكل:
 *   BPGEN:0001:<150 حرف base64>
 * والـ base64 ده JSON مضغوط بـ gzip. بنجمع الشرائح بالترتيب ونفكّها.
 * لو التقرير قديم ومفيهوش الشرائح دي، بنرجّع null — من غير أي تخمين.
 *
 * القراءة مش معتمدة على ترتيب العناصر ولا على حدودها: بنجمع نص كل الصفحات
 * في سلسلة واحدة، وبنقطّعها على علامة BPGEN: نفسها. كده لو pdf.js دمج
 * السطور أو رتّبها غلط أو قسّم الشريحة على أكتر من عنصر، القراءة تفضل صح.
 */

export type PdfPayloadStatus = 'ok' | 'none' | 'incomplete' | 'corrupt';

export interface PdfPayloadResult {
  blueprint: unknown | null;
  chunkCount: number;
  pages: number;
  status: PdfPayloadStatus;
  /** أرقام الشرائح الناقصة (بالأرقام) لو الملف مش كامل. */
  missing: number[];
  /** رسالة الخطأ لو الفك فشل. */
  error?: string;
}

interface PdfTextItem {
  str: string;
}

interface PdfPage {
  getTextContent(): Promise<{ items: PdfTextItem[] }>;
}

interface PdfDocument {
  numPages: number;
  getPage(index: number): Promise<PdfPage>;
}

interface PdfJsModule {
  GlobalWorkerOptions: { workerSrc: string };
  getDocument(source: { data: Uint8Array }): { promise: Promise<PdfDocument> };
}

const MARKER = 'BPGEN:';
const TOTAL_MARKER = 'BPGEN:TOTAL:';

let pdfjsPromise: Promise<PdfJsModule> | null = null;

/** pdf.js بيتحمّل من ملفات ستاتيك في /pdfjs — مش جزء من الباندل. */
function loadPdfJs(): Promise<PdfJsModule> {
  if (!pdfjsPromise) {
    const base = document.baseURI.replace(/[^/]*$/, '');
    const moduleUrl = base + 'pdfjs/pdf.min.mjs';
    pdfjsPromise = import(/* @vite-ignore */ moduleUrl).then((module: PdfJsModule) => {
      module.GlobalWorkerOptions.workerSrc = base + 'pdfjs/pdf.worker.min.mjs';
      return module;
    });
  }

  return pdfjsPromise;
}

/**
 * بتقطّع النص الكامل على علامة BPGEN: وبتاخد اللي بعدها (4 أرقام + ':' + base64).
 * مفيش اعتماد على حدود العناصر، ولا على إن الشريحة في سطر واحد.
 */
export function parseChunks(fullText: string): Map<number, string> {
  const chunks = new Map<number, string>();
  const parts = fullText.split(MARKER);
  for (let index = 1; index < parts.length; index++) {
    const match = /^(\d{4}):([A-Za-z0-9+/=]+)/.exec(parts[index]);
    if (!match) {
      continue;
    }
    const chunkIndex = Number(match[1]);
    if (!chunks.has(chunkIndex)) {
      chunks.set(chunkIndex, match[2]);
    }
  }

  return chunks;
}

/** العدد الكلي اللي Blueprint بيكتبه في آخر الشرائح (BPGEN:TOTAL:0059)، لو موجود. */
export function parseTotal(fullText: string): number | null {
  const match = /BPGEN:TOTAL:(\d{4})/.exec(fullText);
  return match ? Number(match[1]) : null;
}

/** أرقام الشرائح الناقصة بين 1 والعدد المتوقع. */
export function missingChunks(chunks: Map<number, string>, total: number | null = null): number[] {
  if (chunks.size === 0) {
    return [];
  }

  let last = total ?? 0;
  for (const index of chunks.keys()) {
    if (index > last) {
      last = index;
    }
  }

  const missing: number[] = [];
  for (let index = 1; index <= last; index++) {
    if (!chunks.has(index)) {
      missing.push(index);
    }
  }

  return missing;
}

export function formatChunkNumber(index: number): string {
  return String(index).padStart(4, '0');
}

async function gunzip(base64: string): Promise<string> {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index++) {
    bytes[index] = binary.charCodeAt(index);
  }

  return new Response(
    new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
  ).text();
}

export async function readBlueprintFromPdf(file: File): Promise<PdfPayloadResult> {
  const pdfjs = await loadPdfJs();
  const data = new Uint8Array(await file.arrayBuffer());
  const document = await pdfjs.getDocument({ data }).promise;

  let fullText = '';
  for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber++) {
    const page = await document.getPage(pageNumber);
    const content = await page.getTextContent();
    for (const item of content.items) {
      if (item.str) {
        fullText += item.str;
      }
    }
  }

  const chunks = parseChunks(fullText);
  if (chunks.size === 0) {
    return { blueprint: null, chunkCount: 0, pages: document.numPages, status: 'none', missing: [] };
  }

  const total = parseTotal(fullText);
  const missing = missingChunks(chunks, total);
  if (missing.length > 0) {
    return {
      blueprint: null,
      chunkCount: chunks.size,
      pages: document.numPages,
      status: 'incomplete',
      missing
    };
  }

  const indexes = [...chunks.keys()].sort((left, right) => left - right);
  const base64 = indexes.map(index => chunks.get(index) as string).join('');

  try {
    const json = await gunzip(base64);
    const blueprint = JSON.parse(json) as { entities?: unknown[] };
    if (!blueprint || !Array.isArray(blueprint.entities) || blueprint.entities.length === 0) {
      return {
        blueprint: null,
        chunkCount: chunks.size,
        pages: document.numPages,
        status: 'corrupt',
        missing: [],
        error: 'البيانات مفكوكة بس مفيهاش entities'
      };
    }

    return { blueprint, chunkCount: chunks.size, pages: document.numPages, status: 'ok', missing: [] };
  } catch (error) {
    return {
      blueprint: null,
      chunkCount: chunks.size,
      pages: document.numPages,
      status: 'corrupt',
      missing: [],
      error: error instanceof Error ? error.message : String(error)
    };
  }
}
