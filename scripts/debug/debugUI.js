import { Button } from "../../res/ui/button.js";
import { Draggable } from "../../res/ui/components/draggable.js";
import { UI } from "../../res/ui/ui.js";
import { UIHover } from "../../res/ui/ui_hover.js";
import { Canvas } from "../canvas.js";
import { Debug } from "./debugMode.js";

export class DebugUI extends UIHover {
    constructor () {
        super()
        this.x = 730
        this.y = 200
        this.h = 300
        this.w = 400
        this.color = "gray"
        this.buttons = []
        this.create_Buttons()
        UI.add(this)
    }
    tieButtonTo(obj, prop, type) {
        if (type == "toggle") {
            return function toggle() {
                obj[prop] = !obj[prop]
                obj[prop] ? this.color = "green" : this.color = "red"
                Debug.show()
            }
        } else if (type == "trigger") {
            return function trigger() {
                obj[prop]()
                Debug.show()
            }
        }
    }
    create_Buttons() {
        let buttonsData = [
            {text:"Active Debug Mode",type:"toggle",tieTo:{className:Debug,propName:"active"}},
            {text:"Activate Toggle Teams",type:"toggle",tieTo:{className:Debug,propName:"toggleTeam"}},
            {text:"Activate Team Mode",type:"toggle",tieTo:{className:Debug,propName:"teamMode"}},
            {text:"Active Initial Postion Test",type:"toggle",tieTo:{className:Debug,propName:"initialPositionTest"}},
            {text:"Change Currently Team",type:"toggle",tieTo:{className:Debug,propName:"active"}},
            {text:"Keep Position After End of the Match",type:"toggle",tieTo:{className:Debug,propName:"active"}},
            {text:"ForceGameover",type:"trigger",tieTo:{className:Debug,propName:"forceGameover"}},
            {text:"ForcePromotion",type:"trigger",tieTo:{className:Debug,propName:"forceGameover"}},
            {text:"Create Piece",type:"trigger",tieTo:{className:Debug,propName:"forceGameover"}},
            {text:"Edit Piece",type:"trigger",tieTo:{className:Debug,propName:"forceGameover"}},
            {text:"Remove Piece",type:"trigger",tieTo:{className:Debug,propName:"forceGameover"}}
        ]

        buttonsData.forEach((buttonData,i) => {
            let y = i*15
            let color = "blue"
            if (buttonData.type == "toggle") {buttonData.tieTo.className[buttonData.tieTo.propName] ? color = "green" : color = "red"}
            let btn = new Button(this,0,y,15,15,color,buttonData.text,this.tieButtonTo(buttonData.tieTo.className,buttonData.tieTo.propName,buttonData.type))
            this.buttons.push(btn)
        })
    }
    update() {
        Draggable.dragThis(this)
        super.update()
        
    }
    draw() {
        Canvas.drawRect(this.x,this.y,this.w,this.h,this.color)
    }
}