import { Canvas } from "../../canvas.js"
import { Checkerboard } from "../../game/checkerboard.js"
import { Level } from "../../game/game.js"
import { Piece } from "../../game/pieces/piece.js"
import { Mouse } from "../../mouse.js"
import { Button } from "../components/button.js"
import { Draggable } from "../components/draggable.js"
import { ImageButton } from "../components/image_button.js"
import { Text } from "../components/text.js"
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

        Mouse.hoverListeners.push(this)
        this.createButtons()
    }
    updatePieceButton() {
        let team = (this.pieceTeam ? "black" : "white")

        let pieceName = this.piecesList[this.pieceIndex]
        this.objects[1].imgsrc = team + "_" + pieceName
        this.objects[1].objects[0].text = team +" "+ pieceName

    }
    createButtons() {
        // Team Buttons
        let b = new Button(this,10,10,25,25,"white", function () {
            this.color = this.color == "white" ? "black" : "white"
            this.owner.pieceTeam = this.color == "black"
            this.owner.updatePieceButton()
        })
        b.objects.push(new Text(this,"Team Color",40,34))
        this.objects.push(b)
        // Piece Type
        let b2 = new ImageButton(this,10,45,25,25,"white_pawn", function() {
            this.owner.pieceIndex+=1
            if (this.owner.pieceIndex>=this.owner.piecesList.length) {this.owner.pieceIndex=0}
            this.owner.updatePieceButton()
        })
        b2.objects.push(new Text(this,"White Pawn",40,70))
        this.objects.push(b2)
        // Place
        let b3 = new Button(this,10,80,25,25,"green",function () {
            this.owner.show = false
            this.owner.isChoosing = true
            this.forceHover = true
        })
        b3.objects.push(new Text(this,"Place",40,105))
        this.objects.push(b3)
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