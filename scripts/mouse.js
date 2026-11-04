import { Checkboard } from "./checkboard.js"
import { Level } from "./game.js"

export class Mouse {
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

    static isClicked(x, y, w, h) {
        return Mouse.eventType == "click" &&
            Mouse.posX >= x && Mouse.posX <= x + w &&
            Mouse.posY >= y && Mouse.posY <= y + h;
    }

    static update(e) {
        Mouse.posX = e.offsetX - Checkboard.Pos.x
        Mouse.posY = e.offsetY - Checkboard.Pos.y

        if (!Mouse.stop) {
            Mouse.blockX = Math.floor(Mouse.posX/Checkboard.sizeOfSquare)
            Mouse.blockY = Math.floor(Mouse.posY/Checkboard.sizeOfSquare)
        }
    }

    static leftClick(e) {
        Mouse.update(e)
        Mouse.eventType = "click"
        Mouse.lastClickedBlock = {
            blockX:Mouse.blockX,
            blockY:Mouse.blockY}
        Level.animate()
    }

    static mouseMove(e) {
        Mouse.update(e)
        Mouse.eventType = "move"
        Level.animate()
    }
    
}