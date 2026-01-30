import { useState } from 'react';
import { ApiKeyInput, ChatHistory, ChatInput, ErrorMessage, Header } from './components';
import { useChat } from './hooks/useChat';

const API_KEY_STORAGE_KEY = 'openai-api-key';

function getInitialApiKey(): string {
  return localStorage.getItem(API_KEY_STORAGE_KEY) || '';
}

function App() {
  const [apiKey, setApiKey] = useState<string>(getInitialApiKey);

  const { messages, isLoading, error, submitPrompt, clearHistory, clearError } = useChat(apiKey);

  const handleSaveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem(API_KEY_STORAGE_KEY, key);
  };

  const handleClearAll = () => {
    clearHistory();
  };

  // Show API key input if no key is set
  if (!apiKey) {
    return <ApiKeyInput onSave={handleSaveApiKey} />;
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Header onClear={handleClearAll} hasMessages={messages.length > 0} />

      <main className="flex-1 flex flex-col overflow-hidden max-w-4xl w-full mx-auto px-6 py-6">
        {error && <ErrorMessage message={error} onDismiss={clearError} />}

        <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden flex flex-col flex-1 min-h-0">
          <ChatHistory messages={messages} isLoading={isLoading} />

          <div className="border-t border-gray-200 p-4">
            <ChatInput onSubmit={submitPrompt} isLoading={isLoading} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
