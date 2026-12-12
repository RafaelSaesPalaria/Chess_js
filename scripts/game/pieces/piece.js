import { Canvas } from "../../canvas.js"
import { Checkerboard } from "../checkerboard.js"
import { Debug } from "../debug_mode.js"
import { Level } from "../game.js"
import { Movset } from "../movset.js"
import { Path } from "../path.js"

export class Piece {
    static list = []
    static add(piece) {
        Piece.list.push(piece)
    }
    static remove(blockX, blockY) {
        Piece.list = Piece.list.filter(p => !(p.blockX==blockX&&p.blockY==blockY))
    }
    static removeAll() {
        Piece.list = []
    }
    static updateAll() {
        Piece.list.forEach(piece => piece.update())
    }

    static getType(piece) {
        return (piece.constructor.name).toLowerCase()
    }
    static get(blockX, blockY) {
        return Piece.list.find(piece =>
            piece.blockX === blockX &&
            piece.blockY === blockY
        )
    }
    static hasPieceThere(blockX, blockY) {
        return Piece.list.some(piece => 
            piece.blockX === blockX &&
            piece.blockY === blockY
        )
    }

     static hasEnemyThere(blockX,blockY,team) {
        if (Piece.hasPieceThere(blockX,blockY)) {
            return (Piece.get(blockX,blockY).team!=team) 
        }
        return false
    }

    static canOccupy(blockX, blockY,team) {
        let piece = (Piece.get(blockX,blockY))
        return ((!piece || piece.team != team)&&(Piece.isValidPosition(blockX,blockY)))
    }

    static isValidPosition(blockX,blockY) {
        return ((blockX>=0 && blockX<Checkerboard.squareSize[0])&&(blockY>=0&& blockY<Checkerboard.squareSize[1]))
    }

    static size = 10;

    constructor(team,pieceName,blockX,blockY) {
        this.isHovering = false
        this.team = team
        this.blockX = blockX
        this.blockY = blockY
        this.pieceName = pieceName
        this.imgsrc = this.getColor()+"_"+pieceName
    }
    setTeam(team) {
        this.team = team
        this.imgsrc = this.getColor()+"_"+this.pieceName
    }
    getColor() {
        return (this.team == Level.TEAM_WHITE ? "white" : "black")
    }
    update() {
        this.draw()
        this.focusable = (this.team == Level.currentlyTeam) || (Debug.getActive()&&!Debug.getTeamMode())

        if (this.isHovering) {
            this.drawHover(5)
        }
    }
    leftClick() {
        this.path()
    }
    setHover(hover) {
        this.isHovering = hover
    }
    availableMoves() {}
    getMoves(availableMoves) {
        let movesF = []
        let moves = availableMoves
        switch (moves.type) {
            case "line":
                moves.lines.forEach(([x,y]) => {
                    movesF.push(...Movset.line(
                    this.blockX,
                    this.blockY,
                    x,y,
                    this.team
                    ))
                })
                break;
            case "square":
                let test_paths = []
                moves.squares.forEach(([x,y]) => {
                    test_paths.push({blockX:this.blockX+x,blockY:this.blockY+y})
                })
                test_paths.forEach(path => {
                    if (Piece.canOccupy(path.blockX,path.blockY,this.team)) {
                        movesF.push(path)
                    }
                })
                break;
            case "move":
                movesF.push(...moves.moves)
                break;
        }
        return movesF
    }
    path() {
        Path.erase()
        Path.setOwner(this.blockX,this.blockY)
        let availableMoves = this.getMoves(this.availableMoves())

        availableMoves.forEach(move => {
            if (!Movset.isProtectingKing({blockX:this.blockX,blockY:this.blockY},move)||
            (Piece.getType(Piece.get(this.blockX,this.blockY))=="king"&&!this.detectCheck(move.blockX,move.blockY))) {

                let p = new Path(move.blockX,move.blockY)
                p.focusable = true
                if (move.type && move.type=="castling") {
                    
                    p.type = "castling"
                    p.rookX = move.rookX
                    p.rookY = move.rookY
                    p.rookPos = move.rookPos
                }

                Path.add(p)
            }
        })
    }
    drawHover(thickness) {
        let size = Piece.size
        let x = (this.blockX * size) + Checkerboard.pos.x
        let y = (this.blockY * size) + Checkerboard.pos.y
        Canvas.strokeRect(x,y,size,size,thickness)
    }
    draw () {
        Canvas.drawObject(this)
    }
}