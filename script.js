import { Canvas, Resources } from "./scripts/canvas.js"
import { Level } from "./scripts/game.js"
import { Mouse } from "./scripts/mouse.js"

let content = {
    canvas: document.querySelector("#canvas")
}

Canvas.init()
Resources.load()
Mouse.init()
Level.init()


/**
 * Se você clickar no rei quando estiver em check ele da gameover mesmo que não seja checkmate
 * 
 * Quando você usa o roque a torre pode se mover 3x por algum motivo
 * Mudar o nome de tower para rook
 * 
 */

/**
 * [
    {"type":"pawn","team":"0","blockX":0,"blockY":6},
    {"type":"king","team":"0","blockX":4,"blockY":3},
    {"type":"pawn","team":"1","blockX":4,"blockY":5},
    {"type":"pawn","team":"0","blockX":5,"blockY":7},
    {"type":"rook","team":"0","blockX":4,"blockY":7},
    {"type":"rook","team":"0","blockX":7,"blockY":7}
]

JOGO CRASHA PQ quando eu clico no rei
Rei se sente em cheque por causa do peão (ele não esta em cheque)

O PEÃO CONSEGUE PULAR OUTRAS PEÇAS NO SEU PRIMEIRO MOVIMENTO

O Mouse atualiza o jogo 2x

A tela só deveria atualizar quando algo começa ou para de ser hovered (ou quando muda o tamanho da tela)


=-==================
O rei consegue se colocar em cheque se for contra o peão (inválida)

Testar o time inimigo não tem mais nenhum movimento é empate
Testar chequemate

 */