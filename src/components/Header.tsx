interface HeaderProps {
  onClear: () => void;
  hasMessages: boolean;
}

export function Header({ onClear, hasMessages }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-900">AI Chat App</h1>
          <p className="text-sm text-gray-500">Using the OpenAI API</p>
        </div>
      </div>

      {hasMessages && (
        <button
          onClick={onClear}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600
                     bg-red-50 hover:bg-red-100 rounded-lg transition-colors duration-200
                     focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 cursor-pointer"
        >
          Clear History
        </button>
      )}
    </header>
  );
}
