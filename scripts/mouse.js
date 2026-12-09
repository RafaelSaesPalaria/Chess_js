import { Checkerboard } from "./checkerboard.js"

export class Mouse {
    static focus
    static eventType = "move"
    static posX = -1
    static posY = -1

    static init() {
        addEventListener("mousemove", Mouse.mouseMove)
        addEventListener("click", Mouse.leftClick)
    }

    static setFocus(f) {
        Mouse.focus = f
        console.log("Changing Focus to "+f.name)
    }

    static update(e) {
        Mouse.posX = e.offsetX - Checkerboard.pos.x
        Mouse.posY = e.offsetY - Checkerboard.pos.y
        Mouse.focus.update(e)
    }

    static leftClick(e) {
        Mouse.eventType = "click"
        Mouse.update(e) // COMMAND IS REPEATED FROM CLICK AND MOVE
    }

    static mouseMove(e) {
        Mouse.eventType = "move"
        Mouse.update(e) // COMMAND IS REPEATED FROM CLICK AND MOVE
    }

    static isHovering(x,y,w,h) {
        return Mouse.posX >= x && Mouse.posX <= x + w &&
            Mouse.posY >= y && Mouse.posY <= y + h;
    }

    static hasClicked(x, y, w, h) {
        return Mouse.eventType == "click" && Mouse.isHovering(x,y,w,h)
    }
    
}