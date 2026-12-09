// game constants

const GRAVITY = 0.5
const JUMP_FORCE = -12
const MOVE_SPEED = 2.5
const ENEMY_SPEED = 1

//game state variables
let gamestate = {
    score: 0,
    level: 1,
    lives: 3,
    gameRunning: true,
    keys: {}
}

//player object
let player = {
    element: document.getElementById('mario'),
    x: 50,
    y: 300,
    width: 20,
 hieght: 20,
 velocityX: 0,
 belocityY: 0,
 grounded: false,
 big: false,
 bigtimer: 0
}

//game objects
let gameObjects = {
    platforms: [],
    enemies: [],
    coins: [],
    supriseBlocks: [],
    pipes: []
}

//levels
const levels = [
    //level 1
    {
        platforms: [
            {x: 0, y: 360, width: 400, height: 40, type: 'ground'},
            {x: 500, y: 360, width: 300, height: 40, type: 'ground'},
            {x: 200, y: 280, width: 60, height: 20, type: 'floating'},
            {x: 300, y: 240, width: 60, height: 20, type: 'floating'},
            {x: 600, y: 280, width: 80, height: 20, type: 'floating'},
        ],


enemies: [
    {x: 250, y: 344, type: 'brown'},
    {x: 550, y: 355, type: 'brown'}
],
coins: [
    {x: 220, y: 260},
 {x: 320, y: 220},
 {x: 620, y: 260}
],

supriseBlocks: [
    {x: 350, y: 220, type: 'mushroom' }
],

pipes: [
    {x: 750, y: 300}
]

},
//level 2

{
    platforms: [
        {x: 0 ,   y:360 , width:200 , height:40 , type: 'blue'},
        {x:300 , y:360 , width:200 , height:40 , type: 'blue'},
        {x:600 , y:360 , width:200 , height:40 , type: 'blue'},
        {x:150 , y:300 , width:40 , height:20 , type: 'blue'},
        {x:250 , y:280 , width:40 , height:20 , type: 'blue'},
        {x:350 , y:260 , width:40 , height:20 , type: 'blue'},
        {x:450 , y:240 , width:40 , height:20 , type: 'blue'},
        {x:550 , y:280 , width:60 , height:20 , type: 'blue'}
    ],
    enemies: [
        {x: 350, y: 344, type: 'purple'},
        {x: 650, y: 344, type: 'purple'},
        {x: 570, y: 264, type: 'putple'}
    ],
    coins: [
        {x: 170, y: 280},
        {x: 270, y: 260},
        {x: 370, y: 240},
        {x: 470, y: 220},
        {x: 570, y: 260}
    ],
    supriseBlocks: [
        {x: 200, y: 260, type: 'coin'},
        {x: 400, y: 220, type: 'mushroom'}
    ],
    pipes: [
        {x: 750, y: 300}
    ]
}
]

//initialize game
function initGame() {
    loadLevel(gamestate.level -1)
    // gameLoop()
}

function loadLevel(levelIndex) {
    if (levelIndex >= levels.length) {
        //showgameover (true)
        return
    }

    //clearing existing objects
    // clearLevel()
    

    const level = levels[levelIndex]
    const gameArea = document.getElementById('game=area')

    //reset player
    player.x = 50
    player.y = 300
    player.belocityX = 0
    player.velocityY = 0
    player.big = false
    player.bigTimer = 0
    player.element.classname = ''
    updateElementPosition(player.element, player.x, player.y)
    }

    function updateElementPosition(element, x, y){
        element.style.left = x + 'px'
         element.style.top = y + 'px'
    }

    //start game

    initGame()