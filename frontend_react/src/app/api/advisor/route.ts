import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { student_data, predicted_cgpa, predicted_placement, question, model_name } = body;

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "API key not configured in backend." }, { status: 500 });
    }

    const context_query = `Student Profile: Study Time: ${student_data?.StudyTimeWeekly || 0} hrs/week, Absences: ${student_data?.Absences || 0}, Predicted CGPA: ${Number(predicted_cgpa).toFixed(2)}, Extracurriculars: ${student_data?.Extracurricular ? "Yes" : "No"}.\n\nQuestion: ${question}`;

    const payload = {
      model: model_name || "llama-3.1-8b-instant",
      response_format: { type: "json_object" },
      messages: [
        { 
          role: "system", 
          content: "You are an expert student career advisor. Give practical and actionable suggestions based on student data.\n\nYou must return your answer in strictly structured JSON matching this exact format:\n{\n  \"advice\": \"string (general advice)\",\n  \"improvements\": [\"string (actionable step 1)\", \"string (actionable step 2)\"],\n  \"risk_level\": \"low/medium/high\"\n}" 
        },
        { role: "user", content: context_query }
      ]
    };

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("[Groq API Error]", errorData);
      return NextResponse.json({ error: errorData?.error?.message || "Groq API Error" }, { status: response.status });
    }

    const data = await response.json();
    const aiContentString = data?.choices?.[0]?.message?.content;
    let aiResponse;
    try {
      aiResponse = JSON.parse(aiContentString || "{}");
    } catch (parseError) {
      console.error("[JSON Parse Error Failed to parse Groq response]:", aiContentString);
      return NextResponse.json({ error: "Failed to parse AI response into JSON." }, { status: 500 });
    }

    return NextResponse.json(aiResponse);
  } catch (error: any) {
    console.error("[API Route Exception]:", error?.message || error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
