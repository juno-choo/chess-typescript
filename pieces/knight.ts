class Knight extends Piece {
    // These are all the L-shaped offsets a knight can move
    private static readonly MOVE_OFFSETS: [number, number][] = [
        [-2, -1],
        [-2, 1],
        [-1, -2],
        [-1, 2],
        [1, -2],
        [1, 2],
        [2, -1],
        [2, 1],
    ];

    getValidMoves(board: (Piece | null)[][]): Position[] {
        const moves: Position[] = [];

        const { row: currRow, col: currCol } = this.getPosition();
        // Loop through MOVE_OFFSETS
        for (const offset of Knight.MOVE_OFFSETS) {
            // For each offset, calculate the new row/col
            const newRow = currRow + offset[0];
            const newCol = currCol + offset[1];
            // Check if it's in bounds (0-7)
            if (newRow < 0 || newRow > 7 || newCol < 0 || newCol > 7) continue;

            const target = board[newRow][newCol];
            // Check if the square is empty OR has an enemy piece
            if (target === null || target.getColor() !== this.color) {
                moves.push({ row: newRow, col: newCol });
            }
        }
        return moves;
    }
}
