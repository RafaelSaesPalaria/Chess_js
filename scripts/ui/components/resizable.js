import { Canvas } from "../../canvas.js";
import { Checkerboard } from "../../game/checkerboard.js";
import { Mouse } from "../../mouse.js";

export class Resizable {
    static maxDistance = 10;
    static isMouseInBorder(x,y,w,h) {
        return (((Mouse.posX-x<this.maxDistance) ||
        (Mouse.posY-y<this.maxDistance) ||
        (Mouse.posX+this.maxDistance>x+w) ||
        (Mouse.posY+this.maxDistance>y+h))&&
        Mouse.isHovering(x,y,w,h))
    }
    static whichBorder(x,y,w,h) {
        let left = (Mouse.posX-x<this.maxDistance)
        let up = (Mouse.posY-y<this.maxDistance)
        let down = (Mouse.posY+this.maxDistance>y+h)
        let right = (Mouse.posX+this.maxDistance>x+w)
        return {up, left, right, down}
    }

    static resizeThis(obj) {
        if (!Mouse.isHovering(obj.x,obj.y,obj.w,obj.h) && !obj.forceHover) {
            Mouse.setPointer("default")
            obj.resize = null            // FIX THE OBJECT SHALL ERASE THE RESIZE PROPERTY ONCE ITS DONE
        }
        if (this.isMouseInBorder(obj.x,obj.y,obj.w,obj.h) || obj.forceHover) {
            Mouse.setPointer("move")
            if (Mouse.isDown && obj.resize) {

                // Rising method depends on which border
                let dirX = obj.resize.borders.left-obj.resize.borders.right
                let dirY = obj.resize.borders.up-obj.resize.borders.down
                if (0>dirX+dirY) {

                    obj.w = obj.resize.w + (Mouse.posX - obj.resize.mouseX)
                    obj.h = obj.resize.h + (Mouse.posY - obj.resize.mouseY)
                } else {
                    obj.x = obj.resize.x + (Mouse.posX - obj.resize.mouseX)
                    obj.y = obj.resize.y + (Mouse.posY - obj.resize.mouseY)
                    obj.w = obj.resize.w + -(Mouse.posX - obj.resize.mouseX)
                    obj.h = obj.resize.h + -(Mouse.posY - obj.resize.mouseY)
                }//*/
                
                Canvas.erase()
                Checkerboard.update()
                obj.forceHover = true
            } else {
                let borders = this.whichBorder(obj.x,obj.y,obj.w,obj.h)
                obj.resize = {
                    x : obj.x,
                    y : obj.y,
                    w : obj.w,
                    h : obj.h,
                    mouseX : Mouse.posX,
                    mouseY : Mouse.posY,
                    borders
                }
                obj.forceHover = false
            }
        }
    }
}