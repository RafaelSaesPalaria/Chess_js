import { Checkerboard } from "../game/checkerboard.js"
import { Mouse } from "../mouse.js"
import { UI } from "./ui.js"

export class UIHover extends UI {
    update() {
        this.draw()
        this.forceHover = false
        this.buttons.forEach(b => {
            b.update()
        })

        if (!Mouse.isHovering(this.x,this.y,this.w,this.h) && Mouse.focus==this && !this.forceHover) {
            Mouse.setFocus(Checkerboard) // FIX THIS the focus is not only the checkerboard 
            Mouse.setPointer("default")
        }
    }
}