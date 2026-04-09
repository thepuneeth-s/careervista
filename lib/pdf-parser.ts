export async function parsePdfBuffer(buffer: ArrayBuffer | Buffer) {
  const pdfParse = (await import("pdf-parse")).default;
  const result = await pdfParse(Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer));
  return result.text;
}