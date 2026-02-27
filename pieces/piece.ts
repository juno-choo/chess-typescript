// Piece.ts
abstract class Piece {
    protected color: Color;
    protected position: Position;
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

    // Abstract method for polymorphism — derived classes MUST implement this
    abstract getValidMoves(board: ???): Position[];
}
