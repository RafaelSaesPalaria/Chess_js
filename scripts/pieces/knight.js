import { Level } from "../game.js"
import { Piece } from "./piece.js"

export class Knight extends Piece {
    constructor(team,blockX,blockY) {
        super(team,"knight",blockX,blockY)
    }
    availableMoves() {
        let moves = []
        let test_paths = []

        let squares = [
            [-2,1],[-2,-1],[1,-2],[1,2],[-1,2],[-1,-2],[2,1],[2,-1]
        ]

        squares.forEach(([x,y]) => {
            test_paths.push({blockX:this.blockX+x,blockY:this.blockY+y})
        })

        test_paths.forEach(path => {
            if (Level.canOccupy(path.blockX,path.blockY,this.team)) {
                moves.push(path)
            }
        })
        return moves
    }
    path() {
        this.defaultPath()
               
    }
}