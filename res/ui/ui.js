export class UI {
    constructor() {
        this.buttons = []
    }
    update() {
        this.draw()
        this.buttons.forEach(b => {
            b.update()
        })
    }
    draw() {
    }
}