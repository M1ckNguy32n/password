input.onButtonPressed(Button.A, function () {
    if (pass_position == 0) {
        num0 += 1
        if (9 < num0) {
            num0 = 0
        }
        basic.showString("" + (num0))
    }
    if (pass_position == 1) {
        num1 += 1
        if (9 < num1) {
            num1 = 0
        }
        basic.showString("" + (num1))
    }
})
input.onButtonPressed(Button.B, function () {
    pass_position += 1
    if (1 < pass_position) {
        pass_position = 0
    }
    if (pass_position == 0) {
        basic.showString("1")
        basic.pause(200)
        basic.clearScreen()
        basic.showString("" + (num0))
    }
    if (pass_position == 1) {
        basic.showString("2")
        basic.clearScreen()
        basic.pause(200)
        basic.showString("" + (num1))
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    pass_intial += num0 * 1
    pass_intial += num1 * 10
    if (pass_intial == pass_result) {
        for (let index = 0; index < 4; index++) {
            basic.showIcon(IconNames.Yes)
            basic.pause(200)
            basic.clearScreen()
            basic.pause(200)
        }
    } else {
        for (let index = 0; index < 4; index++) {
            basic.showIcon(IconNames.No)
            basic.pause(200)
            basic.clearScreen()
            basic.pause(200)
        }
    }
})
let pass_intial = 0
let num1 = 0
let num0 = 0
let pass_position = 0
let pass_result = 0
pass_result = 31
pass_position = 0
basic.showNumber(0)
