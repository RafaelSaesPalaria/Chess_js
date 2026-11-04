export class UI {
    constructor() {
        this.buttons = []
    }
    update() {
        this.buttons.forEach(b => {
            b.update()
        })
        this.draw()
    }
    draw() {
    }
}