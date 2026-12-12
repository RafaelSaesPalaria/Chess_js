import { Checkerboard } from "../../scripts/checkerboard.js"
import { Mouse } from "../../scripts/mouse.js"
import { UI } from "./ui.js"

export class UIHover extends UI {
    update() {
        this.draw()
        this.buttons.forEach(b => {
            b.update()
        })

        if (!Mouse.isHovering(this.x,this.y,this.w,this.h) && Mouse.focus==this) {
            Mouse.setFocus(Checkerboard) // FIX THIS the focus is not only the checkerboard 
        }
    }
}