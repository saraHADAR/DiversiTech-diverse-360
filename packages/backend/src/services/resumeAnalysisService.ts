import { OpenAI } from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_KEY,
});

export const analyzeResume = async (text: string): Promise<string | undefined> => {
  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      {
        role: "system",
        content: "אתה מנתח קורות חיים מקצועי. תנתח קורות חיים ותציע שיפורים."
      },
      {
        role: "user",
        content: `הנה קורות החיים:\n${text}`
      }
    ],
    temperature: 0.4
  });

    const choice = response.choices?.[0]?.message?.content;

    if (!choice) {
    console.error("No valid response from OpenAI:", response);
    throw new Error("לא התקבלה תגובה תקינה מ־OpenAI");
    }

    return choice;
};
