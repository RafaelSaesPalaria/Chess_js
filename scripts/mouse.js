import { Checkerboard } from "./checkerboard.js"

export class Mouse {
    static focus
    static eventType = "move"
    static posX = 0
    static posY = 0

    static init() {
        addEventListener("mousemove", Mouse.mouseMove)
        addEventListener("click", Mouse.leftClick)
    }

    static setFocus(f) {
        Mouse.focus = f
        console.log("Changing Focus to "+f)
    }

    static update(e) {
        Mouse.posX = e.offsetX - Checkerboard.pos.x
        Mouse.posY = e.offsetY - Checkerboard.pos.y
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

    static isHovering(x,y,w,h) {
        return Mouse.posX >= x && Mouse.posX <= x + w &&
            Mouse.posY >= y && Mouse.posY <= y + h;
    }

    static hasClicked(x, y, w, h) {
        return Mouse.eventType == "click" && Mouse.isHovering(x,y,w,h)
    }
    
}