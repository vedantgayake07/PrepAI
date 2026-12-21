const { GoogleGenAI } = require("@google/genai");
const z = require("zod");
const puppeteer = require("puppeteer");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

const interviewReportJsonSchema = {
  type: "object",
  properties: {
    matchScore: {
      type: "number",
      description:
        "The match score between the candidate's profile and the job description.",
    },
    technicalQuestions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          question: {
            type: "string",
            description: "The technical question asked during the interview.",
          },
          intention: {
            type: "string",
            description: "The intention behind the technical question.",
          },
          answer: {
            type: "string",
            description: "The answer provided by the candidate.",
          },
        },
        required: ["question", "intention", "answer"],
      },
    },
    behavioralQuestions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          question: {
            type: "string",
            description: "The behavioral question asked during the interview.",
          },
          intention: {
            type: "string",
            description: "The intention behind the behavioral question.",
          },
          answer: {
            type: "string",
            description: "The answer provided by the candidate.",
          },
        },
        required: ["question", "intention", "answer"],
      },
    },
    skillGaps: {
      type: "array",
      items: {
        type: "object",
        properties: {
          skill: {
            type: "string",
            description: "The skill gap identified during the interview.",
          },
          severity: {
            type: "string",
            enum: ["low", "medium", "high"],
            description: "The severity of the skill gap.",
          },
        },
        required: ["skill", "severity"],
      },
    },
    preparationPlan: {
      type: "array",
      items: {
        type: "object",
        properties: {
          day: {
            type: "number",
            description: "The day number in the preparation plan.",
          },
          focus: {
            type: "string",
            description: "The focus area for the day in the preparation plan.",
          },
          tasks: {
            type: "array",
            items: { type: "string" },
            description: "Actionable tasks for the day.",
          },
        },
        required: ["day", "focus", "tasks"],
      },
    },
    title: {
      type: "string",
      description: "The title of the preparation plan.",
    },
  },
  required: [
    "matchScore",
    "technicalQuestions",
    "behavioralQuestions",
    "skillGaps",
    "preparationPlan",
    "title",
  ],
};

const interviewReportSchema = z.fromJSONSchema(interviewReportJsonSchema);

async function generateInterviewReport({
  resume,
  selfDescription,
  jobDescription,
}) {
  const prompt = `
    You are an AI assistant that generates a comprehensive interview report based on the candidate's resume: ${resume}, self-description: ${selfDescription}, and job description: ${jobDescription}. The report should include technical questions, behavioral questions, skill gaps, a 7-day preparation plan with daily tasks, and a concise role title.`;

  const interaction = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",
    input: prompt,
    response_format: {
      type: "text",
      mime_type: "application/json",
      schema: interviewReportJsonSchema,
    },
  });

  return JSON.parse(interaction.output_text);
}

async function generatePdfFromHtml(htmlContent) {
  const browser = await puppeteer.launch({
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--single-process",
      "--no-zygote",
    ],
  });
  const page = await browser.newPage();

  await page.setContent(htmlContent, { waitUntil: "networkidle0" });

  const pdfBuffer = await page.pdf({
    format: "A4",
    printBackground: true,
    margin: {
      top: "16mm",
      right: "16mm",
      bottom: "16mm",
      left: "16mm",
    },
  });

  await browser.close();
  return pdfBuffer;
}

async function generateResumePdf({ resume, selfDescription, jobDescription }) {
  const resumePdfJsonSchema = {
    type: "object",
    properties: {
      html: {
        type: "string",
        description:
          "Complete, standalone ATS-friendly HTML document with embedded <style> CSS ready to render as an A4 PDF.",
      },
    },
    required: ["html"],
  };

  const prompt = `Generate a clean, professional, ATS-friendly resume in valid HTML with embedded CSS tailored to the target job description.
- Keep it concise so it fits cleanly on 1 to 2 A4 pages.
- Use clean typography, clear section headings (Summary, Skills, Experience, Projects, Education), subtle borders, and print-safe colors (dark text on white background).
- Do NOT fabricate experience or credentials not supported by the candidate's data.
Candidate Resume: ${resume}
Candidate Self-Description: ${selfDescription}
Target Job Description: ${jobDescription}`;

  const interaction = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",
    input: prompt,
    response_format: {
      type: "text",
      mime_type: "application/json",
      schema: resumePdfJsonSchema,
    },
  });

  const jsonContent = JSON.parse(interaction.output_text);
  const pdfBuffer = await generatePdfFromHtml(jsonContent.html);

  return pdfBuffer;
}

module.exports = {
  generateInterviewReport,
  generateResumePdf,
};
