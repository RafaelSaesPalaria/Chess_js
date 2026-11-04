import { Canvas } from "./scripts/canvas.js"
import { Checkboard } from "./scripts/checkboard.js"
import { Level } from "./scripts/game.js"
import { Mouse } from "./scripts/mouse.js"

let content = {
    canvas: document.querySelector("#canvas")
}

Canvas.init()
Mouse.init()
Level.init()


/**
 * Se você clickar no rei quando estiver em check ele da gameover mesmo que não seja checkmate
 * 
 * Quando você usa o roque a torre pode se mover 3x por algum motivo
 * 
 * 
 */