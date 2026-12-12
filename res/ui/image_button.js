import { Canvas } from "../../scripts/canvas.js";
import { Button } from "./button.js";

export class ImageButton extends Button {
    constructor(owner, x, y, w, h, imgsrc, text, f) {
        super(owner,x,y,w,h,"gray",text,f)
        this.imgsrc = imgsrc
    }
    draw() {
        super.draw()
        Canvas.drawImage(this.x,this.y,this.w,this.h,this.imgsrc)
    }
}