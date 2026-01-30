import type { ApiResponse, Message } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api/chat';

export async function sendMessage(
  prompt: string,
  apiKey: string,
  conversationHistory: Message[] = []
): Promise<ApiResponse> {
  if (!apiKey) {
    throw new Error('API key is required');
  }

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt,
        apiKey,
        conversationHistory,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage =
        errorData.error || errorData.error?.message || `API request failed with status ${response.status}`;
      throw new Error(errorMessage);
    }

    const data = await response.json();
    const content = data.content ?? data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error('No response content received from the API');
    }

    return { content };
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('An unexpected error occurred');
  }
}
