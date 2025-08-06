// components/Board.tsx
import React from 'react';
import Square from './Square';

interface Props {
  squares: ('X' | 'O' | null)[];
  onClick: (i: number) => void;
  winningLine: number[] | null;
}

export default function Board({ squares, onClick, winningLine }: Props) {
  return (
    <div className="grid grid-cols-3 gap-4 bg-gray-900 p-4 rounded-xl shadow-xl">
      {squares.map((value, i) => (
        <Square
          key={i}
          value={value}
          onClick={() => onClick(i)}
          isWinningSquare={winningLine?.includes(i) ?? false}
        />
      ))}
    </div>
  );
}
