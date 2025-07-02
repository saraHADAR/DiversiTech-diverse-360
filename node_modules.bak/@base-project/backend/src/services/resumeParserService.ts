 //import pdfParse from 'pdf-parse';
 import mammoth from 'mammoth';
// export {};
export const parseResumeText = async (buffer: Buffer): Promise<string> => {
  const isPDF = buffer.slice(0, 4).toString() === '%PDF';
  const isDocx = buffer.slice(0, 2).toString() === 'PK';

  if (isPDF) {
   // const data = await pdfParse(buffer);
   // return data.text;
  }

   if (isDocx) {
   const result = await mammoth.extractRawText({ buffer });    return result.value;
}

  throw new Error('סוג הקובץ לא נתמך. יש לשלוח קובץ PDF או DOCX בלבד.');
 };
