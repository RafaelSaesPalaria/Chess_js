import { Promotion_UI } from "../../res/ui/promotion_ui.js"
import { Level } from "../game.js"
import { Movset } from "./movset.js"
import { Piece } from "./piece.js"

export class Pawn extends Piece {
    constructor(team,blockX,blockY) {
        super(team,"pawn",blockX,blockY)
        this.hasMoved = false
    }
    availableMoves() {
        let moves = []
        let dir = (this.team * 2) - 1;
        let squares = [[1,-dir,true],[-1,-dir,true],[0,-dir,false]]
        if (!this.hasMoved && !Level.hasPieceThere(this.blockX,this.blockY-dir)) {squares.push([0,2*-dir,false])}
        squares.forEach(([x,y,hasEnemies]) => {
            if (Movset.hasEnemyThere(this.blockX+x,this.blockY+y,this.team)==hasEnemies &&
                Level.hasPieceThere(this.blockX+x,this.blockY+y)==hasEnemies) {
                moves.push({blockX:this.blockX+x, blockY:this.blockY+y})
            }
        })
        if (dir==-1 && this.blockY==7 || (dir==1 && this.blockY==0)) {
            Level.uis.push(new Promotion_UI(this.blockX,this.blockY,this.team))
        } 
        return {type:"move",moves:moves}
    }
    checkAttackDiagonal(x,y,team) {
        return (Level.hasPieceThere(x,y) && Level.canOccupy(x,y,team))
    }
}