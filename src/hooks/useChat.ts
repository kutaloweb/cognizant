import { useState, useCallback, useEffect, useRef } from 'react';
import type { Message, ChatState } from '../types';
import { sendMessage } from '../services/api';

const STORAGE_KEY = 'ai-chat-history';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

function loadMessagesFromStorage(): Message[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((msg: Message) => ({
        ...msg,
        timestamp: new Date(msg.timestamp),
      }));
    }
  } catch (error) {
    console.error('Failed to load messages from storage:', error);
  }
  return [];
}

function saveMessagesToStorage(messages: Message[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch (error) {
    console.error('Failed to save messages to storage:', error);
  }
}

function getInitialState(): ChatState {
  return {
    messages: loadMessagesFromStorage(),
    isLoading: false,
    error: null,
  };
}

export function useChat(apiKey: string) {
  const [state, setState] = useState<ChatState>(getInitialState);
  const prevMessagesLength = useRef(state.messages.length);

  // Save messages to localStorage whenever they change (but not on initial load)
  useEffect(() => {
    if (state.messages.length !== prevMessagesLength.current) {
      prevMessagesLength.current = state.messages.length;
      if (state.messages.length > 0) {
        saveMessagesToStorage(state.messages);
      }
    }
  }, [state.messages]);

  const submitPrompt = useCallback(
    async (prompt: string) => {
      if (!prompt.trim()) return;

      const userMessage: Message = {
        id: generateId(),
        role: 'user',
        content: prompt.trim(),
        timestamp: new Date(),
      };

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, userMessage],
        isLoading: true,
        error: null,
      }));

      try {
        const response = await sendMessage(prompt, apiKey, state.messages);

        const assistantMessage: Message = {
          id: generateId(),
          role: 'assistant',
          content: response.content,
          timestamp: new Date(),
        };

        setState((prev) => ({
          ...prev,
          messages: [...prev.messages, assistantMessage],
          isLoading: false,
        }));
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : 'An unexpected error occurred';

        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: errorMessage,
        }));
      }
    },
    [apiKey, state.messages]
  );

  const clearHistory = useCallback(() => {
    setState({
      messages: [],
      isLoading: false,
      error: null,
    });
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, []);

  return {
    messages: state.messages,
    isLoading: state.isLoading,
    error: state.error,
    submitPrompt,
    clearHistory,
    clearError,
  };
}
