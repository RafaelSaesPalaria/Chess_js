export class Mouse {
    static hoverListeners = []
    static focus
    static eventType = "move"
    static posX = -1
    static posY = -1
    static isDown = false
    static bodyStyle = document.getElementsByTagName("body")[0].style

    static POINTER_DEFAULT="default"
    static POINTER_MOVE   ="move"
    static POINTER_NS_MOVE="ns-resize"
    static POINTER_EW_MOVE="ew-resize"
    static POINTER_GRABBING="grabbing"

    static init() {
        addEventListener("mousemove", Mouse.mouseHandler)
        addEventListener("click", Mouse.mouseHandler)
        addEventListener("mousedown", Mouse.mouseHandler)
        addEventListener("mouseup", Mouse.mouseHandler)
    }

    static setPointer(pointer) {
        if (Mouse.bodyStyle.cursor!==pointer) {
            Mouse.bodyStyle.cursor = pointer
        }
    }

    static addHoverListener(listener) {
        Mouse.hoverListeners.push(listener)
    }

    static removeHoverListener(listener) {
        Mouse.hoverListeners = Mouse.hoverListeners.filter(
            e => e !== listener
        )
    }

    static updateAllHoverListeners(e) {
        Mouse.hoverListeners.forEach(listener => {
            listener.update()
            if ((Mouse.isHovering(listener.x,listener.y,listener.w,listener.h)) && Mouse.focus!=listener) {
                Mouse.setFocus(listener)
            }
        })
    }

    static setFocus(f) {
        Mouse.focus = f
        console.log(f.name)
    }

    static update(e) {
        Mouse.posX = e.offsetX
        Mouse.posY = e.offsetY
        Mouse.focus.update(e)
        Mouse.updateAllHoverListeners(e)
    }

    static mouseHandler(e) {

        if (e.type == "mousedown" || e.type== "mouseup") {
            Mouse.isDown = e.type == "mousedown"
        } else {
            Mouse.eventType = e.type
            Mouse.update(e)
        }
    }

    static isHovering(x,y,w,h) {
        return Mouse.posX >= x && Mouse.posX <= x + w &&
            Mouse.posY >= y && Mouse.posY <= y + h;
    }

    static hasClicked(x, y, w, h) {
        if (Mouse.eventType == "click" && Mouse.isHovering(x,y,w,h)) {
            Mouse.eventType = null; 
            return true
        }
        return false
    }
    
}