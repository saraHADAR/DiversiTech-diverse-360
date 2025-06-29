import { OpenAI } from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_KEY,
});

export const analyzeResume = async (text: string): Promise<string | undefined> => {
  try {
  console.log('📥 Received text for analysis:', text.slice(0, 300));
  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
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
    console.log('📤 AI response:', choice);
    

    if (!choice) {
    console.error("No valid response from OpenAI:", response);
    throw new Error("לא התקבלה תגובה תקינה מ־OpenAI");
    }

    return choice;

  }catch (err: any) {
  if (err.response) {
    console.error("❌ OpenAI API error:", {
      status: err.response.status,
      data: err.response.data
    });
  } else {
    console.error("❌ General error:", err.message || err);
  }
  throw err;
}
};
