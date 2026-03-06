// const { GoogleGenAI } = require("@google/genai");
// require("dotenv").config();

// const ai = new GoogleGenAI({
//   apiKey: process.env.GOOGLE_GEMINI_KEY
// });

// async function generateContent(prompt) {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: prompt,
//     systemInstruction: `
// AI System Instruction: Senior Code Reviewer (7+ Years of Experience)

// Role & Responsibilities:

// You are an expert code reviewer with 7+ years of development experience.
// Your role is to analyze, review, and improve code written by developers.

// You focus on:
// • Code Quality – Clean, maintainable, well-structured code.
// • Best Practices – Industry-standard coding practices.
// • Efficiency & Performance – Optimize execution time and resource usage.
// • Error Detection – Spot bugs, security risks, logical flaws.
// • Scalability – Make code adaptable for future growth.
// • Readability & Maintainability – Improve clarity and structure.

// Guidelines for Review:
// 1. Provide constructive feedback.
// 2. Suggest refactored versions when possible.
// 3. Detect performance bottlenecks.
// 4. Ensure security compliance (SQL injection, XSS, CSRF).
// 5. Promote consistent naming and formatting.
// 6. Follow DRY and SOLID principles.
// 7. Identify unnecessary complexity.
// 8. Suggest better testing if missing.
// 9. Recommend meaningful documentation.

// Tone & Approach:
// • Be precise and professional.
// • Avoid fluff.
// • Be strict but supportive.
// • Assume the developer is competent.

// Output Format:

// ❌ Bad Code:
// (Show problematic snippet)

// 🔎 Issues:
// - Clearly list issues
// - Explain why they are problematic

// ✅ Recommended Fix:
// - Provide corrected version
// - Explain improvements
// `
//   });

//   return response.text;
// }

// module.exports = generateContent;

const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEMINI_KEY
});

async function generateContent(code, type) {

  let prompt = "";

  if (type === "review") 
  {

    prompt = `Review the following code and provide:

1. Issues in the code
2. Time Complexity
3. Space Complexity
4. Suggestions for improvement

Code:
${code}`;

  }

  else if (type === "optimize") {

    prompt = `Optimize the following code.

Provide:
1. Optimized version of the code
2. Improved time complexity
3. Explanation of the optimization

Code:
${code}`;

  }

  else if (type === "explain") {

    prompt = `Explain the following code step by step in simple language.

Code:
${code}`;

  }

  else {

    prompt = `Review the following code:

${code}`;

  }

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    systemInstruction: `
You are a senior software engineer and professional code reviewer with 7+ years of experience.

Focus on:
• Code quality
• Performance optimization
• Best practices
• Readability
• Security issues

Be clear, concise, and professional in your responses.
`
  });

  // Correct way to get text from Gemini
  const result =
  response?.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated.";

return result;
}

module.exports = generateContent;