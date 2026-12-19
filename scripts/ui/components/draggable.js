import { Canvas } from "../../canvas.js"
import { Checkerboard } from "../../game/checkerboard.js"
import { Mouse } from "../../mouse.js"
import { Resizable } from "./resizable.js"

export class Draggable {
    static dragThis(obj) {
        if (Mouse.isHovering(obj.x,obj.y,obj.w,obj.h) && !obj.forceHover) {
            if (!Resizable.isMouseInBorder(obj.x,obj.y,obj.w,obj.h)) {
                if (!Mouse.isDown) {
                    Mouse.setPointer("default")
                    obj.drag = {
                        x:obj.x,
                        y:obj.y,
                        mouseX: Mouse.posX,
                        mouseY: Mouse.posY
                    }
                } else {
                    Mouse.setPointer("grabbing")
                    obj.x = obj.drag.x+(Mouse.posX - obj.drag.mouseX)
                    obj.y = obj.drag.y+(Mouse.posY - obj.drag.mouseY)

                    Canvas.erase()
                    Checkerboard.update()
                }
            }
        } else {
            obj.drag = null  //FIX: THE OBJECT SHALL ERASE THIS PROPERTY ONCE ITS DONE
        }
    }
}