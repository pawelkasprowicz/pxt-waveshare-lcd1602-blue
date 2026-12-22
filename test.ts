// Dodaj tutaj swój kod
lcd1602Blue.showText("LCD1602 BLUE", 1, 1)
lcd1602Blue.showText("Test biblioteki", 1, 2)

basic.pause(3000)

lcd1602Blue.clearRow(2)
lcd1602Blue.showNumber(123456, 1, 2)

basic.pause(3000)

lcd1602Blue.setBrightness(100)
basic.pause(2000)

lcd1602Blue.setBrightness(25)
basic.pause(2000)

lcd1602Blue.setBrightness(50)
basic.pause(2000)

lcd1602Blue.backlight(false)
basic.pause(2000)

lcd1602Blue.backlight(true)
basic.pause(2000)

lcd1602Blue.clear()

lcd1602Blue.showText("TEST OK", 1, 1)
lcd1602Blue.showText("Jasnosc 50%", 1, 2)

basic.showIcon(IconNames.Yes)