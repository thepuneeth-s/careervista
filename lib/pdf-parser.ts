export async function parsePdfBuffer(buffer: ArrayBuffer | Buffer) {
  const pdfParseModule = await import("pdf-parse/lib/pdf-parse.js");
  const pdfParse = (pdfParseModule.default ?? pdfParseModule) as (input: Buffer) => Promise<{ text: string }>;
  const result = await pdfParse(Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer));
  return result.text;
}