// Dodaj tutaj swój kod
//% color=#185ABD weight=90 icon="\uf108"
//% block="LCD1602 Blue"
//% block.loc.pl="LCD1602 Niebieski"
namespace lcd1602Blue {

    const LCD_ADDRESS = 62
    const LED_ADDRESS = 107

    const COLUMNS = 16
    const ROWS = 2

    let initialized = false
    let brightness = 50
    let backlightEnabled = true

    // LCD command
    function command(value: number): void {
        pins.i2cWriteNumber(
            LCD_ADDRESS,
            value,
            NumberFormat.UInt16BE,
            false
        )
        basic.pause(2)
    }

    // LCD character
    function character(value: number): void {
        pins.i2cWriteNumber(
            LCD_ADDRESS,
            0x4000 + value,
            NumberFormat.UInt16BE,
            false
        )
        basic.pause(1)
    }

    // SN3193 register
    function ledWrite(register: number, value: number): void {
        pins.i2cWriteNumber(
            LED_ADDRESS,
            register * 256 + value,
            NumberFormat.UInt16BE,
            false
        )
    }

    // Update backlight
    function updateBacklight(): void {
        let pwm = 0

        if (backlightEnabled) {
            pwm = Math.round(brightness * 255 / 100)
        }

        ledWrite(0x04, pwm)
        ledWrite(0x07, 0x01)
        ledWrite(0x0A, 0x00)
    }

    // Automatic initialization
    function initialize(): void {
        if (initialized) {
            return
        }

        basic.pause(100)

        command(0x38)
        command(0x38)
        command(0x38)
        command(0x0C)
        command(0x06)
        command(0x01)

        basic.pause(5)

        // SN3193 initialization
        ledWrite(0x00, 0x20)
        ledWrite(0x02, 0x00)

        updateBacklight()

        initialized = true
    }

    // Cursor position
    function cursor(column: number, row: number): void {
        column = Math.constrain(
            Math.round(column), 1, COLUMNS
        )

        row = Math.constrain(
            Math.round(row), 1, ROWS
        )

        if (row == 1) {
            command(0x80 + column - 1)
        } else {
            command(0xC0 + column - 1)
        }
    }

    /**
     * Display text at the selected position.
     */
    //% blockId=lcd1602blue_show_text
    //% block="show text %text at column %column row %row"
    //% block.loc.pl="wyświetl tekst %text w kolumnie %column wierszu %row"
    //% text.defl="Hello!"
    //% column.min=1 column.max=16 column.defl=1
    //% row.min=1 row.max=2 row.defl=1
    //% weight=100
    export function showText(
        text: string,
        column: number = 1,
        row: number = 1
    ): void {

        initialize()

        column = Math.constrain(
            Math.round(column), 1, COLUMNS
        )

        row = Math.constrain(
            Math.round(row), 1, ROWS
        )

        cursor(column, row)

        let count = Math.min(
            text.length,
            COLUMNS - column + 1
        )

        for (let i = 0; i < count; i++) {
            character(text.charCodeAt(i))
        }
    }

    /**
     * Display a number at the selected position.
     */
    //% blockId=lcd1602blue_show_number
    //% block="show number %value at column %column row %row"
    //% block.loc.pl="wyświetl liczbę %value w kolumnie %column wierszu %row"
    //% column.min=1 column.max=16 column.defl=1
    //% row.min=1 row.max=2 row.defl=1
    //% weight=90
    export function showNumber(
        value: number,
        column: number = 1,
        row: number = 1
    ): void {

        showText("" + value, column, row)
    }

    /**
     * Clear the entire display.
     */
    //% blockId=lcd1602blue_clear
    //% block="clear display"
    //% block.loc.pl="wyczyść ekran"
    //% weight=80
    export function clear(): void {
        initialize()
        command(0x01)
        basic.pause(5)
    }

    /**
     * Clear one display row.
     */
    //% blockId=lcd1602blue_clear_row
    //% block="clear row %row"
    //% block.loc.pl="wyczyść wiersz %row"
    //% row.min=1 row.max=2 row.defl=1
    //% weight=70
    export function clearRow(row: number): void {
        initialize()
        cursor(1, row)

        for (let i = 0; i < COLUMNS; i++) {
            character(32)
        }

        cursor(1, row)
    }

    /**
     * Set backlight brightness from 0 to 100 percent.
     */
    //% blockId=lcd1602blue_brightness
    //% block="set brightness %percent \\%"
    //% block.loc.pl="ustaw jasność %percent \\%"
    //% percent.min=0 percent.max=100 percent.defl=50
    //% weight=60
    export function setBrightness(percent: number): void {
        initialize()

        brightness = Math.constrain(percent, 0, 100)
        backlightEnabled = true

        updateBacklight()
    }

    /**
     * Turn the backlight on or off.
     */
    //% blockId=lcd1602blue_backlight
    //% block="backlight %enabled"
    //% block.loc.pl="podświetlenie %enabled"
    //% enabled.shadow=toggleOnOff
    //% enabled.defl=true
    //% weight=50
    export function backlight(enabled: boolean): void {
        initialize()

        backlightEnabled = enabled

        updateBacklight()
    }
}