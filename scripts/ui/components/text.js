import { Canvas } from "../../canvas.js"

export class Text {
    constructor(owner,text,x,y) {
        this.text = text
        this.owner = owner
        this.size = 24
        this.color = "black"
        this.x = x
        this.y = y
    }
    update() {
        this.draw()
    }
    draw() {
        let x = this.x + this.owner.x
        let y = this.y + this.owner.y
        Canvas.write(x,y,this.text,this.color,this.size)
    }
}