import { Gameover_UI } from "../../res/ui/gameover_ui.js"
import { Checkerboard } from "../checkerboard.js"
import { Level } from "../game.js"

export class Movset {
    static line(initialX, initialY, dirX, dirY, team) {
        
        let squares = []
        let x = initialX + dirX
        let y = initialY + dirY

        if (dirX === 0 && dirX === dirY) return

        while ((x>=0 && x< Checkerboard.squareSize[0])&&
               (y>=0 && y< Checkerboard.squareSize[1])) {

            if (Level.hasPieceThere(x,y)) {
                if(Level.getPiece(x,y).team == team) {break} 
                else if (Level.getPiece(x,y).team != team) {
                    squares.push({blockX:x,blockY:y})
                    break
                }
            } else {
                squares.push({blockX:x,blockY:y})
            }

        

            x+=dirX
            y+=dirY
        }
        return squares
    }

    static around(initialX, initialY,radius, team) {
        let squares = []
        for (let x = -radius; x <= radius; x++) {
            for (let y = -radius; y <= radius; y++) {
                if (!(x==0 && y==0) && Level.canOccupy(initialX+x,initialY+y,team)) {
                    let square = {blockX:initialX+x,blockY:initialY+y}
                    squares.push(square)
                }
            }
        }
        return squares
    }

    static castling(king) {
        let moves = []
        if (!king.hasMoved) {
            let rooks = Checkerboard.pieces.filter(
                piece => Level.getType(piece)=="rook" &&
                piece.team==king.team && !piece.hasMoved)

            rooks.forEach(t => {
                let xDist = t.blockX - king.blockX
                let xDir = xDist > 0 ? 1 : -1
                let pathClear = true
                
                for (let i = king.blockX+xDir; i!== t.blockX; i+=xDir) {
                    if (Level.hasPieceThere(i,king.blockY)) {
                        pathClear = false;
                        break;
                    }
                    
                }

                if (pathClear) {
                    moves.push({blockX:t.blockX,blockY:t.blockY
                    ,type:"castling"
                    ,rookPos:{blockX:t.blockX,blockY:t.blockY}
                    ,rookX:king.blockX+xDir,rookY:t.blockY})
                }
                
            })
        }
        return moves
    }

    /**Movset.isProtectingKing({blockX:this.blockX,blockY:this.blockY},all) */

    static hasEnemyThere(blockX,blockY,team) {
        if (Level.hasPieceThere(blockX,blockY)) {
            return (Level.getPiece(blockX,blockY).team!=team) 
        }
        return false
    }

    static isProtectingKing(owner,desiredpath) {

        let p = Level.getPiece(owner.blockX,owner.blockY)
        let p2
        if (!p) return false
        let team = p.team

        if (Level.hasPieceThere(desiredpath.blockX,desiredpath.blockY)) {
            if (Level.getPiece(desiredpath.blockX,desiredpath.blockY).team!=team) {
                p2 = Level.getPiece(desiredpath.blockX, desiredpath.blockY)
                Level.removePiece(desiredpath.blockX,desiredpath.blockY)
            }
        }

        //Checkboard.removePiece(x,y)
        p.blockX = desiredpath.blockX
        p.blockY = desiredpath.blockY


        let king = Checkerboard.pieces.find(piece => Level.getType(piece)=="king"&&piece.team==team)
        if (!king) {
            p.blockX = owner.blockX
            p.blockY = owner.blockY
            if (p2) {
                Checkerboard.pieces.push(p2)
            }
            return false;
        }

        let isKingUnderAttack = Checkerboard.pieces.some(piece => {
            if (piece.team !== team) {
                let moves = piece.availableMoves();
                return moves.some(move => move.blockX === king.blockX && move.blockY === king.blockY);
            }
        
        });
        p.blockX = owner.blockX
        p.blockY = owner.blockY
        if (p2) {
            Checkerboard.pieces.push(p2)
        }

        //CHECK FOR GAMEOVER
        Movset.movesToProtectKing(this.team)


        return isKingUnderAttack
    }

    static movesToProtectKing(team) {
        let king = Checkerboard.pieces.find(piece => Level.getType(piece)=="king"&&piece.team==team)
        if (!king) {return}

        // Is king currently at check?
        let enemies = Checkerboard.pieces.filter(piece => piece.team != team)
        let isKingInCheck = enemies.some(enemy => {
            let moves = enemy.availableMoves();
            return moves.some(move => move.blockX === king.blockX && move.blockY === king.blockY);
        })

        // If not at check, return
        if(!isKingInCheck) {return}
        
        let allies = Checkerboard.pieces.filter(piece => piece.team == team)
        let hasMoves= allies.some(ally => {
            let moves = ally.availableMoves()
            moves.some(move => {
                let initialX = ally.blockX
                let initialY = ally.blockY

                ally.blockX = move.blockX
                ally.blockY = move.blockY

                let stillInCheck = enemies.some(enemy => {

                    if (enemy.blockX === move.blockX && enemy.blockY === move.blockY) {return false}
                    
                    let enemyMoves = enemy.availableMoves()
                    return enemyMoves.some(m => m.blockX === king.blockX && m.blockY === king.blockY)
                })

                ally.blockX = initialX
                ally.blockY = initialY

                return stillInCheck
            })
        })
        if (!hasMoves) {
            Level.uis.push(new Gameover_UI(enemies[0].team))
        }

        // If there's no moves then it's checkmate
    }
}

// Se a remoção atual do owner deixa o rei em cheque pare