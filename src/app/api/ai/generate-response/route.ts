import { NextRequest, NextResponse } from 'next/server';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

interface GenerateRequest {
  reviewText: string;
  reviewerName: string;
  rating: number;
  tone?: string;
  businessName?: string;
}

async function generateWithGemini(prompt: string): Promise<string> {
  if (!GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY not configured');
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 300,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      })
    }
  );

  if (!response.ok) {
    const error = await response.text();
    console.error('Gemini API error:', error);
    throw new Error('Failed to generate response from Gemini');
  }

  const data = await response.json();
  
  if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
    return data.candidates[0].content.parts[0].text;
  }
  
  throw new Error('Invalid response from Gemini');
}

function getFallbackResponse(rating: number, reviewerName: string, tone: string): string {
  const name = reviewerName.split(' ')[0];
  
  const responses: Record<string, Record<string, string>> = {
    positive: {
      professional: `Thank you so much for your wonderful feedback, ${name}! We're truly delighted to hear about your positive experience. Your kind words mean the world to our team, and we're committed to maintaining the high standards you've come to expect from us. We look forward to serving you again soon!`,
      friendly: `Hey ${name}! Thank you SO much for the amazing review! We absolutely love having customers like you! Can't wait to see you again soon!`,
      enthusiastic: `WOW, ${name}! Thank you for this incredible feedback! Reviews like yours are what motivate our entire team! We're absolutely thrilled you had such a great experience!`,
      apologetic: `Thank you for your kind words, ${name}! We're so grateful for your positive feedback and support.`
    },
    neutral: {
      professional: `Thank you for taking the time to share your feedback, ${name}. We value your honest opinion and are always looking for ways to improve. If there's anything specific we can do to enhance your future visits, please don't hesitate to let us know.`,
      friendly: `Thanks for the feedback, ${name}! We appreciate you letting us know how we're doing. We're always working to make things even better!`,
      enthusiastic: `Thank you for sharing your thoughts, ${name}! Your feedback helps us grow! Hope to see you back soon!`,
      apologetic: `We appreciate your honest feedback, ${name}. We're always striving to improve and your input helps us do that.`
    },
    negative: {
      professional: `${name}, thank you for bringing this to our attention. We sincerely apologize that your experience didn't meet expectations. We take all feedback seriously and would love the opportunity to make this right. Please reach out to us directly.`,
      friendly: `Hi ${name}, we're really sorry to hear about your experience. This definitely isn't what we aim for, and we'd love to make it up to you. Please reach out!`,
      enthusiastic: `We're so sorry to hear this, ${name}. Your feedback is important and we want to make things right. Please give us another chance!`,
      apologetic: `Dear ${name}, we are deeply sorry for the disappointing experience. This is not reflective of our standards. Please contact us directly – we want to personally ensure this is resolved.`
    }
  };

  const sentiment = rating >= 4 ? 'positive' : rating >= 3 ? 'neutral' : 'negative';
  return responses[sentiment][tone] || responses[sentiment].professional;
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();
    const { reviewText, reviewerName, rating, tone = 'professional', businessName = 'our business' } = body;

    if (!reviewText || !reviewerName || rating === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields: reviewText, reviewerName, rating' },
        { status: 400 }
      );
    }

    const sentiment = rating >= 4 ? 'positive' : rating >= 3 ? 'neutral' : 'negative';
    let response: string;

    if (GEMINI_API_KEY) {
      const prompt = `You are a professional customer service representative for ${businessName}. Generate a ${tone} response to this ${sentiment} customer review (${rating} stars):

Review: "${reviewText}"
Reviewer: ${reviewerName}

Requirements:
- Keep the response under 150 words
- Be genuine and ${tone}
- Address specific points mentioned in the review
- If negative, apologize sincerely and offer to make it right
- If positive, express genuine gratitude
- Don't use generic phrases like "valued customer"
- Use the reviewer's first name naturally
- End with an invitation to return or continue the conversation

Generate ONLY the response text, no quotes or explanations.`;

      try {
        response = await generateWithGemini(prompt);
      } catch (aiError) {
        console.error('Gemini error, using fallback:', aiError);
        response = getFallbackResponse(rating, reviewerName, tone);
      }
    } else {
      response = getFallbackResponse(rating, reviewerName, tone);
    }

    return NextResponse.json({
      success: true,
      response: response.trim(),
      sentiment,
      tone,
      aiPowered: !!GEMINI_API_KEY,
      meta: {
        generatedAt: new Date().toISOString(),
        characterCount: response.length,
        platform: 'ReviewForge AI'
      }
    });
  } catch (error) {
    console.error('Error generating response:', error);
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    );
  }
}