export class UI {
    static list = []
    static add(uii) {
        UI.list.push(uii)
    }
    static updateAll() {
        UI.list.forEach(ui => ui.update())
    }
    static remove(uii) {
        UI.list = UI.list.filter(ui => ui!= uii)
    }
    static removeAll() {
        UI.list = []
    }

    constructor() {
        this.objects = []
    }

    update() {
        this.draw()
        this.objects.forEach(b => {
            b.update()
        })
    }
    draw() {
    }
}