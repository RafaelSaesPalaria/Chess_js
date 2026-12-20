import { Canvas } from "../../canvas.js"
import { Checkerboard } from "../../game/checkerboard.js"
import { Level } from "../../game/game.js"
import { Piece } from "../../game/pieces/piece.js"
import { Mouse } from "../../mouse.js"
import { Button } from "../components/button.js"
import { Draggable } from "../components/draggable.js"
import { ImageButton } from "../components/image_button.js"
import { UIHover } from "../ui_hover.js"

export class Create_Piece_UI extends UIHover {
    constructor() {
        super()
        this.x = 100
        this.y = 100
        this.w = 200
        this.h = 150
        this.color = "gray"

        this.pieceTeam = Level.TEAM_WHITE
        this.piecesList = ["pawn","knight","bishop","rook","queen","king"]
        this.pieceIndex = 0
        this.show = true
        this.isChoosing = false

        this.buttons = []
        Mouse.hoverListeners.push(this)
        this.createButtons()
    }
    createButtons() {
        // Team Buttons
        this.buttons.push(new Button(this,10,10,25,25,"white","Team Color", function () {
            this.color = this.color == "white" ? "black" : "white"
            this.owner.pieceTeam = this.color == "black"
        }))
        // Piece Type
        this.buttons.push(new ImageButton(this,10,45,25,25,"white_pawn","white_Pawn", function() {
            this.owner.pieceIndex+=1
            if (this.owner.pieceIndex>=this.owner.piecesList.length) {this.owner.pieceIndex=0}
            let pieceName = this.owner.piecesList[this.owner.pieceIndex]
            let pieceFullName = (this.owner.pieceTeam ? "black" : "white") + "_" + pieceName
            this.imgsrc = pieceFullName

            this.text = pieceFullName
        }))

        // Place
        this.buttons.push(new Button(this,10,80,25,25,"green","place",function () {
            this.owner.show = false
            this.owner.isChoosing = true
            this.forceHover = true
        }))
    }
    update() {
        super.update()
        Draggable.dragThis(this)

        if (this.isChoosing) {
            let y = Math.floor((Mouse.posY-Checkerboard.pos.y)/Piece.size)
            let x = Math.floor((Mouse.posX-Checkerboard.pos.x)/Piece.size)
            if (Mouse.isDown) {
                Level.createPiece(this.piecesList[this.pieceIndex],this.pieceTeam,x,y)
                Mouse.removeHoverListener(this)
                console.log(Mouse.hoverListeners)
            }

        }
    }
    draw() {
        if (this.show) {
            Canvas.drawRect(this.x,this.y,this.w,this.h,this.color)
            Canvas.strokeRect(this.x,this.y,this.w,this.h,2,"black")
        }
    }
}