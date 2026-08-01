import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(request) {
  const { resume, jobDescription } = await request.json();

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `Compare this resume to the job description. Give a match score out of 100 and 3 specific improvements.

Resume: ${resume}
Job Description: ${jobDescription}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  return Response.json({ result: text });
}