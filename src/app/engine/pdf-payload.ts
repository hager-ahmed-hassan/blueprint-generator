/**
 * قراءة بيانات الـ blueprint من ملف PDF طالع من Blueprint.
 *
 * Blueprint بيطبع جوه التقرير سطور مخفية (لون أبيض) بالشكل:
 *   BPGEN:0001:<150 حرف base64>
 * والـ base64 ده JSON مضغوط بـ gzip. بنجمع الشرائح بالترتيب ونفكّها.
 * لو التقرير قديم ومفيهوش الشرائح دي، بنرجّع null — من غير أي تخمين.
 */

export interface PdfPayloadResult {
  blueprint: unknown | null;
  chunkCount: number;
  pages: number;
}

interface PdfTextItem {
  str: string;
  transform: number[];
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

export async function readBlueprintFromPdf(file: File): Promise<PdfPayloadResult> {
  const pdfjs = await loadPdfJs();
  const data = new Uint8Array(await file.arrayBuffer());
  const document = await pdfjs.getDocument({ data }).promise;

  const chunks: { index: number; text: string }[] = [];
  for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber++) {
    const page = await document.getPage(pageNumber);
    const content = await page.getTextContent();
    for (const item of content.items) {
      if (!item.str || item.str.indexOf('BPGEN:') < 0) {
        continue;
      }
      const match = /BPGEN:(\d{4}):([A-Za-z0-9+/=]*)/.exec(item.str);
      if (match) {
        chunks.push({ index: Number(match[1]), text: match[2] });
      }
    }
  }

  if (chunks.length === 0) {
    return { blueprint: null, chunkCount: 0, pages: document.numPages };
  }

  chunks.sort((left, right) => left.index - right.index);
  const base64 = chunks.map(chunk => chunk.text).join('');

  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index++) {
    bytes[index] = binary.charCodeAt(index);
  }

  const json = await new Response(
    new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
  ).text();

  return { blueprint: JSON.parse(json), chunkCount: chunks.length, pages: document.numPages };
}
