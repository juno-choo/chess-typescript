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

    getValidMoves(board: Board): Position[] {
        const moves: Position[] = [];

        const { row: currRow, col: currCol } = this.getPosition();
        // Loop through MOVE_OFFSETS
        for (const offset of Knight.MOVE_OFFSETS) {
            // For each offset, calculate the new row/col
            const newRow = currRow + offset[0];
            const newCol = currCol + offset[1];
            // Check if the square is empty OR has an enemy piece
            if (board.isValidSquare(newRow, newCol, this.color)) {
                moves.push({ row: newRow, col: newCol });
            }
        }
        return moves;
    }
}
