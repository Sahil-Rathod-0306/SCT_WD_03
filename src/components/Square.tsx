interface Props {
  value: 'X' | 'O' | null;
  onClick: () => void;
  isWinningSquare: boolean;
}

export default function Square({ value, onClick, isWinningSquare }: Props) {
  return (
    <button
      className={`w-24 h-24 text-5xl font-bold rounded-lg transition-all duration-200
        ${value === 'X' ? 'text-blue-400' : value === 'O' ? 'text-red-400' : 'text-gray-300'}
        ${isWinningSquare ? 'bg-green-600 animate-pulse' : 'bg-gray-800 hover:bg-gray-700'}
      `}
      onClick={onClick}
    >
      {value}
    </button>
  );
}
