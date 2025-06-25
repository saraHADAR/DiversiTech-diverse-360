import pdfParse from 'pdf-parse';

/**
 * מפענח טקסט מקובץ קורות חיים מסוג PDF.
 *
 * מקבל buffer (קובץ PDF) ומחזיר את הטקסט הגולמי שנמצא בתוכו.
 * אם הקובץ אינו PDF, תיזרק שגיאה.
 *
 * @param buffer - תוכן הקובץ בפורמט Buffer (לדוגמה מתוך Multer).
 * @returns הטקסט הגולמי שנמצא בקובץ ה-PDF.
 */
export const parseResumeText = async (buffer: Buffer): Promise<string> => {
  // בדיקה בסיסית אם הקובץ באמת PDF (מבוסס על חתימה של קובצי PDF: %PDF)
  const isPDF = buffer.slice(0, 4).toString() === '%PDF';
  if (!isPDF) {
    throw new Error('הקובץ שסופק אינו קובץ PDF תקין');
  }

  const data = await pdfParse(buffer);
  return data.text;
};
