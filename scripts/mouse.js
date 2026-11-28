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

    static setFocus(f) {
        Mouse.focus = f
        console.log("Changing Focus to "+f)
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
       Mouse.focus.update(e)
    }

    static leftClick(e) {
        
        Mouse.eventType = "click"
        Mouse.lastClickedBlock = {
            blockX:Mouse.blockX,
            blockY:Mouse.blockY}
        Mouse.update(e)
    }

    static mouseMove(e) {
        Mouse.eventType = "move"
        Mouse.update(e)
    }
    
}