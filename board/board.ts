class Board {
    protected grid: (Piece | null)[][];

    isValidSquare(row: number, col: number, friendlyColor: Color): boolean {
        if (row < 0 || row > 7 || col < 0 || col > 7) return false;
        const target = this.grid[row][col];
        return target === null || target.getColor() !== friendlyColor;
    }

    constructor() {
        // Initialize board with pieces arranged?
    }

    get;
}
