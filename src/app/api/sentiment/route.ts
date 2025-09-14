import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

// Define the sentiment type
type Sentiment = "positive" | "negative" | "neutral";

export async function POST(request: Request) {
  try {
    // Parse the request body
    const { text } = await request.json();
    
    // Validate input
    if (!text || typeof text !== "string") {
      return NextResponse.json(
        { error: "Invalid text provided" },
        { status: 400 }
      );
    }

    // Validate API key
    if (!process.env.GOOGLE_GEMINI_API_KEY) {
      console.error("GOOGLE_GEMINI_API_KEY is not set");
      return NextResponse.json(
        { error: "Sentiment analysis is not configured properly" },
        { status: 500 }
      );
    }

    // Initialize Google Generative AI with API key from environment variables
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY);

    // Get the generative model
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Create a prompt for sentiment analysis
    const prompt = `
      Analyze the sentiment of the following Vietnamese text and respond with ONLY ONE word: "positive", "negative", or "neutral".
      
      Text: "${text}"
      
      Rules:
      - Respond with exactly one word: "positive", "negative", or "neutral"
      - Do not include any other text in your response
      - If the text is empty or unclear, respond with "neutral"
    `;

    // Generate content
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const sentimentText = response.text().trim().toLowerCase();

    // Validate and return the sentiment
    let sentiment: Sentiment = "neutral";
    if (sentimentText === "positive" || sentimentText === "negative" || sentimentText === "neutral") {
      sentiment = sentimentText as Sentiment;
    } else {
      // Default to neutral if the response is unexpected
      console.warn(`Unexpected sentiment response: ${sentimentText}. Defaulting to neutral.`);
    }

    return NextResponse.json({ sentiment });
  } catch (error) {
    console.error("Error analyzing sentiment with Google Gemini:", error);
    return NextResponse.json(
      { error: "Failed to analyze sentiment" },
      { status: 500 }
    );
  }
}