import { Canvas } from "../../canvas.js";
import { Checkerboard } from "../../game/checkerboard.js";
import { Mouse } from "../../mouse.js";

export class Resizable {
    static maxDistance = 10;
    static isMouseInBorder(x,y,w,h) {
        return ((Mouse.posX-x<this.maxDistance) ||
        (Mouse.posY-y<this.maxDistance) ||
        (Mouse.posX+this.maxDistance>x+w) ||
        (Mouse.posY+this.maxDistance>y+h))
    }
    static resizeThis(obj) {
        if (!Mouse.isHovering(obj.x,obj.y,obj.w,obj.h) && !obj.forceHover) {
            Mouse.setPointer("default")
            //obj.resize = null            // FIX THE OBJECT SHALL ERASE THE RESIZE PROPERTY ONCE ITS DONE
        }
            if (this.isMouseInBorder(obj.x,obj.y,obj.w,obj.h) || obj.forceHover) {
                Mouse.setPointer("move")
                if (Mouse.isDown && obj.resize) {
                    let dirX = -1
                    obj.x = obj.resize.x + (Mouse.posX - obj.resize.mouseX)
                    obj.y = obj.resize.y + (Mouse.posY - obj.resize.mouseY)
                    obj.w = obj.resize.w + (obj.resize.mouseX - Mouse.posX)
                    obj.h = obj.resize.h + (obj.resize.mouseY - Mouse.posY)
                    
                    Canvas.erase()
                    Checkerboard.update()
                    obj.forceHover = true
                } else {
                    obj.resize = {
                        x : obj.x,
                        y : obj.y,
                        w : obj.w,
                        h : obj.h,
                        mouseX : Mouse.posX,
                        mouseY : Mouse.posY
                    }
                    obj.forceHover = false
                }
            }
    }
}