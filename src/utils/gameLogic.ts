export interface WinnerInfo {
  winner: 'X' | 'O';
  line: number[];
}

export interface MinimaxMove {
  index: number;
  score: number;
}

export function calculateWinner(squares: (string | null)[]): WinnerInfo | null {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6],
  ];
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a] as 'X' | 'O', line: [a, b, c] };
    }
  }
  return null;
}

export function minimax(squares: (string | null)[], player: 'X' | 'O'): MinimaxMove {
  const opponent = player === 'O' ? 'X' : 'O';
  const winnerInfo = calculateWinner(squares);

  if (winnerInfo?.winner === 'X') return { score: -10, index: -1 };
  if (winnerInfo?.winner === 'O') return { score: 10, index: -1 };

  const empty = squares
    .map((val, idx) => val === null ? idx : null)
    .filter((v): v is number => v !== null);

  if (empty.length === 0) return { score: 0, index: -1 };

  const moves: MinimaxMove[] = [];

  for (const idx of empty) {
    const newBoard = [...squares];
    newBoard[idx] = player;
    const result = minimax(newBoard, opponent);
    moves.push({ score: result.score, index: idx });
  }

  return player === 'O'
    ? moves.reduce((best, move) => (move.score > best.score ? move : best))
    : moves.reduce((best, move) => (move.score < best.score ? move : best));
}
