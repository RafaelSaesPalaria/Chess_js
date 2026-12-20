import { Canvas } from "../canvas.js"
import { Debug } from "../game/debug_mode.js"
import { Button } from "./components/button.js"
import { Draggable } from "./components/draggable.js"
import { Resizable } from "./components/resizable.js"
import { Text } from "./components/text.js"
import { UI } from "./ui.js"
import { UIHover } from "./ui_hover.js"


export class DebugUI extends UIHover {
    constructor () {
        super()
        this.x = 730
        this.y = 200
        this.h = 400
        this.w = 420
        this.color = "gray"
        this.create_Buttons()
        UI.add(this)
    }
    tieButtonTo(obj, prop, type) {
        if (type == "toggle") {
            return function toggle() {
                obj[prop] = !obj[prop]
                obj[prop] ? this.color = "green" : this.color = "red"
            }
        } else if (type == "trigger") {
            return function trigger() {
                obj[prop]()
            }
        }
    }
    create_Buttons() {
        let buttonsData = [
            {text:"Activate Debug Mode",type:"toggle",tieTo:{className:Debug,propName:"active"}},
            {text:"Activate Auto Team Toggle",type:"toggle",tieTo:{className:Debug,propName:"toggleTeam"}},
            {text:"Activate Team Mode",type:"toggle",tieTo:{className:Debug,propName:"teamMode"}},
            {text:"Activate Initial Position Test",type:"toggle",tieTo:{className:Debug,propName:"initialPositionTest"}},
            {text:"Toggle Team",type:"trigger",tieTo:{className:Debug,propName:"toggleCurrentlyTeam"}},
            {text:"Save Pos",type:"trigger",tieTo:{className:Debug,propName:"saveInitialPos"}},
            {text:"Load Pos",type:"trigger",tieTo:{className:Debug,propName:"loadInitialPos"}},
            {text:"ForceGameover",type:"trigger",tieTo:{className:Debug,propName:"forceGameover"}},
            {text:"ForcePromotion",type:"trigger",tieTo:{className:Debug,propName:"forceGameover"}},
            {text:"Create Piece",type:"trigger",tieTo:{className:Debug,propName:"createPiece"}},
            {text:"Edit Piece",type:"trigger",tieTo:{className:Debug,propName:"forceGameover"}},
            {text:"Remove Piece",type:"trigger",tieTo:{className:Debug,propName:"forceGameover"}},
            {"text":"Can move to any path","type":"toggle",tieTo:{className:Debug,propName:"teamMode"}}
        ]

        buttonsData.forEach((buttonData,i) => {
            let y = (i*30)+10
            let color = "blue"
            if (buttonData.type == "toggle") {buttonData.tieTo.className[buttonData.tieTo.propName] ? color = "green" : color = "red"}
            let btn = new Button(this,10,y,25,25,color,this.tieButtonTo(buttonData.tieTo.className,buttonData.tieTo.propName,buttonData.type))
            btn.objects.push(new Text(this,buttonData.text,40,y+24))
            this.objects.push(btn)
        })
    }
    update() {
        Draggable.dragThis(this)
        Resizable.resizeThis(this)
        super.update()
    }
    draw() {
        Canvas.drawRect(this.x,this.y,this.w,this.h,this.color)
        Canvas.strokeRect(this.x,this.y,this.w,this.h,2,"black")
    }
}