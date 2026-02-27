class Rook extends Piece {
    private static readonly MOVE_OFFSETS: [number, number][] = [
        [0, -1],
        [0, 1],
        [1, 0],
        [-1, 0],
    ];
    getValidMoves(board: Board): Position[] {
        const moves: Position[] = [];

        const { row: currRow, col: currCol } = this.getPosition();
        // Loop through MOVE_OFFSETS
        for (const offset of Rook.MOVE_OFFSETS) {
            let newRow = currRow + offset[0];
            let newCol = currCol + offset[1];

            while (newRow >= 0 && newRow <= 7 && newCol >= 0 && newCol <= 7) {
                const target = board.getSquare(newRow, newCol);

                if (target !== null) {
                    // Hit a piece — capture if enemy, then stop either way
                    if (target.getColor() !== this.color) {
                        moves.push({ row: newRow, col: newCol });
                    }
                    break;
                }

                // Empty square — valid move, keep sliding
                moves.push({ row: newRow, col: newCol });
                newRow += offset[0];
                newCol += offset[1];
            }
        }
        return moves;
    }
}
