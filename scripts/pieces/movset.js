import { Gameover_UI } from "../../res/ui/gameover_ui.js"
import { UI } from "../../res/ui/ui.js"
import { Checkerboard } from "../checkerboard.js"
import { Piece } from "./piece.js"

export class Movset {
    static line(initialX, initialY, dirX, dirY, team) {
        
        let squares = []
        let x = initialX + dirX
        let y = initialY + dirY

        if (dirX === 0 && dirX === dirY) return

        while ((x>=0 && x< Checkerboard.squareSize[0])&&
               (y>=0 && y< Checkerboard.squareSize[1])) {

            if (Piece.hasPieceThere(x,y)) {
                if(Piece.get(x,y).team == team) {break} 
                else if (Piece.get(x,y).team != team) {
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
                if (!(x==0 && y==0) && Piece.canOccupy(initialX+x,initialY+y,team)) {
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
            let rooks = Piece.list.filter(
                piece => Piece.get(piece)=="rook" &&
                piece.team==king.team && !piece.hasMoved)

            rooks.forEach(t => {
                let xDist = t.blockX - king.blockX
                let xDir = xDist > 0 ? 1 : -1
                let pathClear = true
                
                for (let i = king.blockX+xDir; i!== t.blockX; i+=xDir) {
                    if (Piece.hasPieceThere(i,king.blockY)) {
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

    static isProtectingKing(owner,desiredpath) {

        let p = Piece.get(owner.blockX,owner.blockY)
        let p2
        if (!p) return false
        let team = p.team

        if (Piece.hasEnemyThere(desiredpath.blockX,desiredpath.blockY)) {
            p2 = Piece.get(desiredpath.blockX, desiredpath.blockY)
                Piece.remove(desiredpath.blockX,desiredpath.blockY)
        }

        //Checkboard.removePiece(x,y)
        p.blockX = desiredpath.blockX
        p.blockY = desiredpath.blockY


        let king = Piece.list.find(piece => Piece.getType(piece)=="king"&&piece.team==team)
        if (!king) {
            p.blockX = owner.blockX
            p.blockY = owner.blockY
            if (p2) {
                Piece.add(p2)
            }
            return false;
        }

        let isKingUnderAttack = Piece.list.some(piece => {
            if (piece.team !== team) {
                let moves = piece.getMoves(piece.availableMoves());
                return moves.some(move => move.blockX === king.blockX && move.blockY === king.blockY);
            }
        
        });
        p.blockX = owner.blockX
        p.blockY = owner.blockY
        if (p2) {
             Piece.add(p2)
        }

        //CHECK FOR GAMEOVER
        Movset.movesToProtectKing(team)


        return isKingUnderAttack
    }

    static movesToProtectKing(team) {
        let king = Piece.list.find(piece => Piece.getType(piece)=="king"&&piece.team==team)
        if (!king) {return}

        // Is king currently at check?
        let enemies = Piece.list.filter(piece => piece.team != team)
        let isKingInCheck = enemies.some(enemy => {
            let moves = enemy.getMoves(enemy.availableMoves());
            return moves.some(move => move.blockX === king.blockX && move.blockY === king.blockY);
        })

        // If not at check, return
        //if(!isKingInCheck) {return}
        
        let allies = Piece.list.filter(piece => piece.team == team)
        let movesThatSaveTheKing = []
        allies.some(ally => {
            let moves = ally.getMoves(ally.availableMoves())
            moves.forEach(move => {        // TESTA SE O MOVIMENTO SERIA CAPAZ DE TIRAR O REI DO CHEQUE
                let initialX = ally.blockX
                let initialY = ally.blockY

                ally.blockX = move.blockX
                ally.blockY = move.blockY

                let stillInCheck = enemies.some(enemy => {

                    if (enemy.blockX === move.blockX && enemy.blockY === move.blockY) {return false}
                    
                    let enemyMoves = enemy.getMoves(enemy.availableMoves())
                    return enemyMoves.some(m => m.blockX === king.blockX && m.blockY === king.blockY)
                })

                ally.blockX = initialX
                ally.blockY = initialY

                if (!stillInCheck) {
                    movesThatSaveTheKing.push(move)
                }
            })
        })

        // CHECKS for checkmate or drawn
        if (movesThatSaveTheKing.length == 0 && isKingInCheck) {
            UI.add(new Gameover_UI(enemies[0].team))
        } else if ((movesThatSaveTheKing.length == 0 && !isKingInCheck )) {
            UI.add(new Gameover_UI(-1))
        }

        // If there's no moves then it's checkmate
    }
}

// Se a remoção atual do owner deixa o rei em cheque pare