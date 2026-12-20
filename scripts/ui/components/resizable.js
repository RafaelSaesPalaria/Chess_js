import { Canvas } from "../../canvas.js";
import { Checkerboard } from "../../game/checkerboard.js";
import { Mouse } from "../../mouse.js";

export class Resizable {
    static maxDistance = 10;
    static minSize = 25;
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

    static getBorderDir(x,y,w,h) {
        let borders = this.whichBorder(x,y,w,h)
        let dirX = borders.left-borders.right
        let dirY = borders.up-borders.down
        return {dirX, dirY}
    }

    static resizeThis(obj) {
        if (!Mouse.isHovering(obj.x,obj.y,obj.w,obj.h) && !obj.forceHover) {
            Mouse.setPointer(Mouse.POINTER_DEFAULT)
            obj.resize = null            // FIX THE OBJECT SHALL ERASE THE RESIZE PROPERTY ONCE ITS DONE
        }
        if (this.isMouseInBorder(obj.x,obj.y,obj.w,obj.h) || obj.forceHover) {
            let borders = this.getBorderDir(obj.x,obj.y,obj.w,obj.h)
            let dirrX = borders.dirX
            let dirrY = borders.dirY

            if (dirrX!=0&&dirrY==0) {
                Mouse.setPointer(Mouse.POINTER_EW_MOVE)
            } else if (dirrY!=0&&dirrX==0) {
                Mouse.setPointer(Mouse.POINTER_NS_MOVE)
            } else {
                Mouse.setPointer(Mouse.POINTER_MOVE)
            }


            if (Mouse.isDown && obj.resize) {

                // Rising method depends on which border
                let dirX = obj.resize.borders.dirX
                let dirY = obj.resize.borders.dirY

                if (0<dirX+dirY) {
                    obj.x = obj.resize.x + dirX*(Mouse.posX - obj.resize.mouseX)
                    obj.y = obj.resize.y + dirY*(Mouse.posY - obj.resize.mouseY)
                    
                }

                obj.w = obj.resize.w + dirX*(obj.resize.mouseX - Mouse.posX)
                obj.h = obj.resize.h + dirY*(obj.resize.mouseY - Mouse.posY)
                
                obj.w = obj.w>Resizable.minSize ? obj.w : Resizable.minSize
                obj.h = obj.h>Resizable.minSize ? obj.h : Resizable.minSize

                Canvas.erase()
                Checkerboard.update()
                obj.forceHover = true
            } else {
                let borders = this.getBorderDir(obj.x,obj.y,obj.w,obj.h)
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