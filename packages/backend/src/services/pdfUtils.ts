import pdfParse from 'pdf-parse';

/**
 * מפענח טקסט מקובץ קורות חיים מסוג PDF.
 * @param buffer - תוכן הקובץ בפורמט Buffer
 * @returns הטקסט הגולמי שנמצא בקובץ
 */
export const parseResumeText = async (buffer: Buffer): Promise<string> => {
  const isPDF = buffer.slice(0, 4).toString() === '%PDF';
  if (!isPDF) {
    throw new Error('הקובץ שסופק אינו קובץ PDF תקין');
  }

  const data = await pdfParse(buffer);
  return data.text;
};
