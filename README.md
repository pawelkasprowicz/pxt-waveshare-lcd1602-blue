# Waveshare LCD1602 Blue

Simple MakeCode extension for Waveshare LCD1602
I2C Module v2.0 Blue with SN3193 LED controller.

## Features

- Automatic initialization
- 16 columns and 2 rows
- Display text and numbers
- Clear display or selected row
- Backlight brightness 0-100%
- Backlight on/off
- English and Polish blocks
- No additional configuration required

## Default settings

- LCD I2C address: 0x3E (62)
- LED I2C address: 0x6B (107)
- Default brightness: 50%
- Continuous backlight mode

## Connections

| LCD1602 | micro:bit |
|---------|-----------|
| SDA     | P20       |
| SCL     | P19       |
| VCC     | 3V        |
| GND     | GND       |

## Example

    lcd1602Blue.showText("Hello!", 1, 1)
    lcd1602Blue.showNumber(123, 1, 2)

Columns: 1-16
Rows: 1-2

## Supported hardware

Waveshare LCD1602 I2C Module v2.0 Blue
BBC micro:bit V2

## License

MIT

## Supported targets

* for PXT/microbit


> Otwórz tę stronę na [https://pawelkasprowicz.github.io/pxt-waveshare-lcd1602-blue/](https://pawelkasprowicz.github.io/pxt-waveshare-lcd1602-blue/)

## Użyj jako rozszerzenia

To repozytorium można dodać jako **rozszerzenie** w MakeCode.

* otwórz [https://makecode.microbit.org/](https://makecode.microbit.org/)
* kliknij na **Nowy Projekt**
* kliknij **Rozszerzenia** w menu oznaczonym kołem zębatym
* szukaj **https://github.com/pawelkasprowicz/pxt-waveshare-lcd1602-blue** i importuj

## Edytuj ten projekt

Aby edytować to repozytorium w MakeCode.

* otwórz [https://makecode.microbit.org/](https://makecode.microbit.org/)
* kliknij **Importuj**, a następnie **Importuj URL**
* wklej **https://github.com/pawelkasprowicz/pxt-waveshare-lcd1602-blue** i kliknij importuj

#### Metadane (używane do wyszukiwania, renderowania)

* for PXT/microbit
<script src="https://makecode.com/gh-pages-embed.js"></script><script>makeCodeRender("{{ site.makecode.home_url }}", "{{ site.github.owner_name }}/{{ site.github.repository_name }}");</script>
