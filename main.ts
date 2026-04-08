bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.Happy)
})
bluetooth.onBluetoothDisconnected(function () {
    basic.showIcon(IconNames.No)
})
bluetooth.onUartDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    receivedString = bluetooth.uartReadUntil(serial.delimiters(Delimiters.NewLine))
    x = parseFloat(receivedString.substr(0, 2))
    y = parseFloat(receivedString.substr(2, 2))
    z = parseFloat(receivedString.substr(4, 2))
    yaw = parseFloat(receivedString.substr(6, 2))
    pitch = parseFloat(receivedString.substr(8, 2))
    roll = parseFloat(receivedString.substr(10, 2))
    mouth = parseFloat(receivedString.substr(12, 2))
    pins.servoWritePin(AnalogPin.P0, Math.map(mouth, 0, 10, 180, 0))
    pins.servoWritePin(AnalogPin.P1, Math.map(pitch, 10, 100, 0, 90))
})
let mouth = 0
let roll = 0
let pitch = 0
let yaw = 0
let z = 0
let y = 0
let x = 0
let receivedString = ""
bluetooth.startUartService()
basic.showIcon(IconNames.Square)
