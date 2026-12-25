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
 *
 * كل فشل بيرجع بسبب واضح (status + detail) عشان يتشخّص من غير تخمين.
 */

export type PdfPayloadStatus =
  | 'ok' // اتقرأ كله تمام
  | 'none' // الملف مقروء لكن مفيهوش شرائح BPGEN
  | 'incomplete' // فيه شرائح ناقصة
  | 'corrupt' // الشرائح موجودة بس فك الضغط/الـ JSON فشل
  | 'reader' // مكتبة قراءة الـ PDF نفسها مشتغلتش
  | 'error'; // خطأ أثناء القراءة

export interface PdfPayloadResult {
  blueprint: unknown | null;
  chunkCount: number;
  pages: number;
  status: PdfPayloadStatus;
  /** أرقام الشرائح الناقصة (بالأرقام) لو الملف مش كامل. */
  missing: number[];
  /** عدد عناصر النص اللي اتقرأت من الملف. */
  textItems: number;
  /** تفاصيل تقنية مختصرة للخطأ — بتتعرض في سطر صغير تحت الرسالة. */
  detail?: string;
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

function describe(error: unknown): string {
  if (error instanceof Error) {
    return `${error.name}: ${error.message}`;
  }

  return String(error);
}

const MARKER = 'BPGEN:';
const TOTAL_MARKER = 'BPGEN:TOTAL:';

interface Reader {
  module: PdfJsModule;
  name: string;
}

const CANDIDATES = [
  { module: 'pdfjs/pdf.min.mjs', worker: 'pdfjs/pdf.worker.min.mjs', name: 'pdf.js' },
  { module: 'pdfjs/pdf.legacy.min.mjs', worker: 'pdfjs/pdf.worker.legacy.min.mjs', name: 'pdf.js legacy' }
];

let readersPromise: Promise<{ readers: Reader[]; failures: string[] }> | null = null;

/**
 * pdf.js بيتحمّل من ملفات ستاتيك في /pdfjs — مش جزء من الباندل.
 * بنحمّل النسخة العادية والنسخة legacy مع بعض: لو المتصفح مش قادر يشغّل
 * النسخة العادية (متصفح/WebView قديم ناقص features حديثة) بنقرا بالـ legacy.
 */
function loadReaders(): Promise<{ readers: Reader[]; failures: string[] }> {
  if (!readersPromise) {
    readersPromise = (async () => {
      const base = document.baseURI.replace(/[^/]*$/, '');
      const readers: Reader[] = [];
      const failures: string[] = [];

      for (const candidate of CANDIDATES) {
        try {
          const module = (await import(/* @vite-ignore */ base + candidate.module)) as PdfJsModule;
          module.GlobalWorkerOptions.workerSrc = base + candidate.worker;
          readers.push({ module, name: candidate.name });
        } catch (error) {
          failures.push(`${candidate.name}: ${describe(error)}`);
        }
      }

      return { readers, failures };
    })();

    // لو مفيش ولا قارئ اتحمّل، منخزّنش الفشل للأبد — المحاولة الجاية تعيد من الأول.
    readersPromise.then(result => {
      if (result.readers.length === 0) {
        readersPromise = null;
      }
    });
  }

  return readersPromise;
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
  const empty = (status: PdfPayloadStatus, detail?: string): PdfPayloadResult => ({
    blueprint: null,
    chunkCount: 0,
    pages: 0,
    status,
    missing: [],
    textItems: 0,
    detail
  });

  const { readers, failures } = await loadReaders();
  if (readers.length === 0) {
    return empty('reader', failures.join(' | '));
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const openErrors: string[] = [];
  let document: PdfDocument | null = null;

  // بنجرب كل قارئ، ولكل قارئ محاولتين: العادي، وبعدها نسخة بتطفي eval
  // (بعض المتصفحات/الـ WebView بتمنعه). أول واحد بينجح هو اللي بنكمل بيه.
  for (const reader of readers) {
    for (const options of [{ data: bytes }, { data: bytes, isEvalSupported: false, useSystemFonts: true }]) {
      try {
        document = await reader.module.getDocument(options).promise;
        break;
      } catch (error) {
        openErrors.push(`${reader.name}: ${describe(error)}`);
      }
    }

    if (document) {
      break;
    }
  }

  if (!document) {
    return empty('error', `فتح الملف: ${openErrors[0]}${openErrors.length > 1 ? ` (${openErrors.length} محاولات)` : ''}`);
  }

  let fullText = '';
  let textItems = 0;
  try {
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber++) {
      const page = await document.getPage(pageNumber);
      const content = await page.getTextContent();
      for (const item of content.items) {
        if (item.str) {
          fullText += item.str;
          textItems++;
        }
      }
    }
  } catch (error) {
    return { ...empty('error', `قراءة النص: ${describe(error)}`), pages: document.numPages, textItems };
  }

  const chunks = parseChunks(fullText);
  if (chunks.size === 0) {
    return { ...empty('none'), pages: document.numPages, textItems };
  }

  const total = parseTotal(fullText);
  const missing = missingChunks(chunks, total);
  if (missing.length > 0) {
    return {
      blueprint: null,
      chunkCount: chunks.size,
      pages: document.numPages,
      status: 'incomplete',
      missing,
      textItems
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
        textItems,
        detail: 'البيانات مفكوكة بس مفيهاش entities'
      };
    }

    return {
      blueprint,
      chunkCount: chunks.size,
      pages: document.numPages,
      status: 'ok',
      missing: [],
      textItems
    };
  } catch (error) {
    return {
      blueprint: null,
      chunkCount: chunks.size,
      pages: document.numPages,
      status: 'corrupt',
      missing: [],
      textItems,
      detail: describe(error)
    };
  }
}
