// Piece.ts
abstract class Piece {
    protected color: Color;
    protected position: Position; // Should we be getting this from Board.grid[][]? Do we not need this anymore now with the board class?
    protected isAlive: boolean;

    constructor(color: Color, position: Position) {
        this.color = color;
        this.position = position;
        this.isAlive = true;
    }

    getColor(): Color {
        return this.color;
    }

    getPosition(): Position {
        return { ...this.position }; // Spreading to make a shallow-copy instead of reference
    }

    moveTo(newPosition: Position): void {
        this.position = newPosition;
    }

    // Every piece have different valid moves
    // Abstract method for polymorphism — derived classes MUST implement this
    abstract getValidMoves(board: Board): Position[];
}
