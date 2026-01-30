import type { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[80%] md:max-w-[70%] rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-blue-600 text-white rounded-br-md'
            : 'bg-gray-100 text-gray-900 rounded-bl-md'
        }`}
      >
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-xs font-medium ${isUser ? 'text-blue-100' : 'text-gray-500'}`}>
            {isUser ? 'You' : 'AI Bot'}
          </span>
          <span className={`text-xs ${isUser ? 'text-blue-200' : 'text-gray-400'}`}>
            {formatTime(message.timestamp)}
          </span>
        </div>
        <div className="whitespace-pre-wrap break-words leading-relaxed">{message.content}</div>
      </div>
    </div>
  );
}
