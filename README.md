# node-red-dashboard-2-ui-selector-switch

A 3-position industrial selector switch widget (**slide** & **roto** modes) with independent latching, customizable colors/labels, and input feedback for **Node-RED Dashboard 2.0** (`@flowfuse/node-red-dashboard`).

Трёхпозиционный промышленный переключатель (**ползунковый** и **поворотный** режимы) с независимой фиксацией крайних положений, настройкой цветов/подписей и обратной связью по входу для **Node-RED Dashboard 2.0**.

## Examples / Примеры отображения

![Selector Switch Examples](https://raw.github.usercontent.com/Dima12-ui/node-red-dashboard-2-ui-selector-switch/main/examples.png)

## Installation / Установка

Install via the Node-RED **Manage Palette** menu or run in your Node-RED user directory (`~/.node-red`):

```bash
npm install node-red-dashboard-2-ui-selector-switch
```

## Features & Configuration / Возможности и настройки

* **Display Mode / Вид (`slide` / `roto`):**
  * `slide` — 3-position linear slider with center detent (recommended grid size: `3x2` or `3x3`).
  * `roto` — Industrial rotary selector knob with `-45° / 0° / +45°` rotation (recommended grid size: `3x3`).
* **Independent Latching / Независимая фиксация:**
  * Enable **Latched (с фиксацией)** separately for Left (`-1`) and Right (`1`) positions. Unchecked positions act as momentary spring-return buttons returning to Center (`0`) on release.
* **Custom Styling / Внешний вид:**
  * Configure widget title, left/right scale labels, status badge text, and active colors for all three positions.
* **Flexible Input & Output / Гибкий вход и выход:**
  * **Input Property:** Read feedback from `msg.payload`, `msg.key`, or any custom property to synchronize the switch state without triggering an output loop.
  * **Output Property & Typed Values:** Emit `number`, `string`, `boolean`, or `JSON` values to any message property with an optional `msg.topic`.
