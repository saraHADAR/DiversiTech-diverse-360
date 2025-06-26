import { OpenAI } from 'openai';
import { Job } from '../models/JobModel';
import { parseResumeText } from './pdfUtils';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_KEY,
});

export const generateCoverLetterFromResume = async (
  buffer: Buffer,
  job: Job
): Promise<string> => {
  const resumeText = await parseResumeText(buffer);

  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      {
        role: "system",
        content:
          " אתה כותב מכתבים מקדימים מקצועיים עבור מועמדות. המכתב צריך להיות באורך של 5 שורות, ממוקד, מותאם אישית למשרה, עם טון חיובי ומשפט המסכם את הבקשה.",
      },
      {
        role: "user",
        content: `הנה פרטי המשרה:\n${job.title}\n${job.description}\n${job.requirements}\n\nוהנה קורות החיים של המועמדת:\n${resumeText}\n\nכתוב מכתב מקדים להגשת מועמדות.`,
      },
    ],
    temperature: 0.5,
  });

  const choice = response.choices?.[0]?.message?.content;

  if (!choice) {
    console.error("לא התקבלה תשובה תקינה מ־OpenAI:", response);
    throw new Error("לא התקבלה תגובה תקינה מ־GPT");
  }

  return choice;
};
