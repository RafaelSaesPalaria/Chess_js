import { Canvas } from "../../canvas.js";
import { Button } from "./button.js";

export class ImageButton extends Button {
    constructor(owner, x, y, w, h, imgsrc, text, f) {
        super(owner,x,y,w,h,"gray",text,f)
        this.imgsrc = imgsrc
    }
    draw() {
        super.draw()
        let x = this.x + this.owner.x
        let y = this.y + this.owner.y
        Canvas.drawImage(x,y,this.w,this.h,this.imgsrc)
    }
}