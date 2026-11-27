let actualLight: number = 0;
let referenceLight: number = 0;
const thresholdLight: number = 30;
let startTime: number = 0
let gameTime: number = 0
let gameStart: boolean = false

basic.pause(1000)

for (let i = 1; i < 6; i += 1) {
    referenceLight += input.lightLevel()
}

referenceLight /= 5

basic.forever(function () {
    actualLight = input.lightLevel()
    if (actualLight < referenceLight - thresholdLight) {
        if (gameStart === true){
            gameStart = false
            endGame()
        }
    }
    else {
        console.log(0)
    }
})
function endGame ():void{
    gameTime = control.millis() - startTime
    basic.showNumber(gameTime)

}
input.onButtonPressed(Button.A, function() {
    
    basic.showLeds(`
    # . . . #
    . # . # .
    . . # . .
    . # . # .
    # . . . #
    `)
    basic.pause(randint(400, 3000))
    startTime = control.millis()
    basic.clearScreen()
    gameStart = true
})