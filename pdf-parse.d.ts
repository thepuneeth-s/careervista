declare module 'pdf-parse/lib/pdf-parse.js' {
  function pdfParse(input: Buffer): Promise<{ text: string }>;
  export default pdfParse;
}
