import { Checkerboard } from "./checkerboard.js"
import { Level } from "./game.js"
import { Piece } from "./pieces/piece.js"

export class Mouse {
    static focus
    static stop = false
    static eventType = "move"
    static posX = 0
    static posY = 0

    static blockX = 0
    static blockY = 0

    static lastClickedBlock = {"blockX" : 0, "blockY" : 0}

    static init() {
        addEventListener("mousemove", Mouse.mouseMove)
        addEventListener("click", Mouse.leftClick)
    }

    static isHovering(x,y,w,h) {
        return Mouse.posX >= x && Mouse.posX <= x + w &&
            Mouse.posY >= y && Mouse.posY <= y + h;
    }

    static hasClicked(x, y, w, h) {
        return Mouse.eventType == "click" && Mouse.isHovering(x,y,w,h)
            
    }

    static update(e) {
        Mouse.posX = e.offsetX - Checkerboard.Pos.x
        Mouse.posY = e.offsetY - Checkerboard.Pos.y

        /*
        if (!Mouse.stop) {
            Mouse.blockX = Math.floor(Mouse.posX/Checkerboard.sizeOfSquare)
            Mouse.blockY = Math.floor(Mouse.posY/Checkerboard.sizeOfSquare)
        }*/
       if (Mouse.focus) {
            Mouse.focus.elements.forEach(o => {
                if (!o.focusable) return
                let y = o.blockY*Checkerboard.sizeOfSquare
                let x = o.blockX*Checkerboard.sizeOfSquare
                if (Mouse.isHovering(x,y,Piece.size,Piece.size)) {
                    o.setHover(true)
                    if (Mouse.hasClicked(x,y,Piece.size,Piece.size)) {
                        o.leftClick()
                    }
                } else {
                    o.setHover(false)
                }
            });
       }
    }

    static leftClick(e) {
        
        Mouse.eventType = "click"
        Mouse.lastClickedBlock = {
            blockX:Mouse.blockX,
            blockY:Mouse.blockY}
        Mouse.update(e)
        Level.animate()
    }

    static mouseMove(e) {
        Mouse.eventType = "move"
        Mouse.update(e)
        Level.animate()
    }
    
}