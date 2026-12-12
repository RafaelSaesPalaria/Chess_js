import { Canvas } from "../../../scripts/canvas.js";
import { Checkerboard } from "../../../scripts/checkerboard.js";
import { Mouse } from "../../../scripts/mouse.js";

export class Draggable {
    static dragThis(obj) {
        if (!Mouse.isDown) {
            obj.drag = {
                x:obj.x,
                y:obj.y,
                mouseX: Mouse.posX,
                mouseY: Mouse.posY
            }
            
        } else {
            obj.x = obj.drag.x+(Mouse.posX - obj.drag.mouseX)
            obj.y = obj.drag.y+(Mouse.posY - obj.drag.mouseY)

            Canvas.erase()
            Checkerboard.update()
        }
    }
}