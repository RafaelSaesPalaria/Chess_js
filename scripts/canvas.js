import { Checkerboard } from "./game/checkerboard.js"
import { Piece } from "./game/pieces/piece.js"

export class ImageBuffer {
    static images = []
    static getImage(imgsrc) {
        let x = this.images.find(image => image.imgsrc === imgsrc)
        if (x) {return x.img}

        let img = new Image()
        img.onerror = function() {
            img.onerror = null
            img.src = new URL("./res/pieces/null.png", window.location.href).href
        }
        img.src = new URL("./res/pieces/"+imgsrc+".png", window.location.href).href
        img.onload = () => {
            ImageBuffer.images.push({imgsrc:imgsrc,img:img})
            return img
        }
    }
}

export class Resources {
    static load() {
        let pieces = ["pawn","rook","bishop","king","queen","knight"]
        let resources = []
        pieces.forEach(piece => 
            {resources.push("black_"+piece)
            resources.push("white_"+piece)
        })
        resources.forEach(resource => {
            ImageBuffer.getImage(resource)
        })
    }
}

export class Canvas {
    static canvas = document.querySelector("#canvas")
    static c = document.querySelector("canvas").getContext("2d")
    static width  = this.c.width
    static height = this.c.height

    static init() {
        Canvas.resize()
        addEventListener("resize",Canvas.resize)
    }
    static resize() {
        let x = document.body.clientWidth
        let y = document.body.clientHeight
        Canvas.canvas.height = y
        Canvas.canvas.width = x
        Canvas.width = x
        Canvas.height= y
        Checkerboard.resize()
    }
    static erase() {
        Canvas.c.clearRect(0,0,Canvas.canvas.width,Canvas.canvas.height)
    }
    static drawObject(object) {
        let size = Piece.size
        let x = (object.blockX * size)+Checkerboard.pos.x
        let y = (object.blockY * size)+Checkerboard.pos.y
        if (object.imgsrc) {
            Canvas.drawImage(x,y,size,size,object.imgsrc)
        } else if (object.color) {
            Canvas.drawRect(x,y,size,size,object.color)
        }
    }
    static strokeObject(object,thickness) {
        let size = Piece.size
        let x = object.blockX * size
        let y = object.blockY * size
        Canvas.strokeRect(x,y,size,size,thickness)
    }
    static drawRect(x,y,w,h,color) {
        Canvas.c.fillStyle = color
        Canvas.c.fillRect(x,y,w,h)
    }
    static drawImage(x,y, w ,h, imgsrc) {
        let img = ImageBuffer.getImage(imgsrc)
        if (img) {
            Canvas.c.drawImage(img,x,y,w,h)
        }
    }
    static write(x,y,text,color,size = 24) {
        Canvas.c.fillStyle = color
        Canvas.c.font = size+"px serif";
        Canvas.c.fillText(text,x,y)
    }
    static strokeRect(x,y,w,h,thickness, color = "white") {
        Canvas.c.strokeStyle = color; 
        Canvas.c.lineWidth = thickness;
        Canvas.c.strokeRect(
            x+(thickness/2),
            y+(thickness/2),
            w-(thickness),
            h-(thickness))
    }
}