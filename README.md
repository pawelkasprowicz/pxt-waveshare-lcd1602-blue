# Waveshare LCD1602 Blue

Simple MakeCode extension for Waveshare LCD1602
I2C Module v2.0 Blue with SN3193 LED controller.

## Module overview

Front and rear view of the Waveshare LCD1602 I2C
Module v2.0 Blue.

![Waveshare LCD1602 I2C Module v2.0 Blue](<Moduł LCD1602 I2C – widok przód i tył.png>)

## Features

- Automatic initialization
- 16 columns and 2 rows
- Display text and numbers
- Clear display or selected row
- Backlight brightness 0-100%
- Backlight on/off
- Continuous backlight without pulsation
- English and Polish blocks
- No additional configuration required

## Default settings

| Parameter | Default value |
|-----------|---------------|
| LCD I2C address | 0x3E (62) |
| LED I2C address | 0x6B (107) |
| LED controller | SN3193 |
| Brightness | 50% |
| Backlight mode | Continuous |
| Initialization | Automatic |

## Connections

| LCD1602 | micro:bit |
|---------|-----------|
| SDA     | P20       |
| SCL     | P19       |
| VCC     | 3V        |
| GND     | GND       |

## Available functions

- Show text
- Show number
- Clear display
- Clear selected row
- Set backlight brightness
- Turn backlight on or off

## Example - JavaScript

    lcd1602Blue.showText("Hello!", 1, 1)
    lcd1602Blue.showNumber(123, 1, 2)
    lcd1602Blue.setBrightness(50)

## Example - Python

    lcd1602Blue.show_text("Hello!", 1, 1)
    lcd1602Blue.show_number(123, 1, 2)
    lcd1602Blue.set_brightness(50)

Columns: 1-16

Rows: 1-2

Brightness: 0-100%

## Supported hardware

- Waveshare LCD1602 I2C Module v2.0 Blue
- BBC micro:bit V2

## License

MIT

## Supported targets

* for PXT/microbit