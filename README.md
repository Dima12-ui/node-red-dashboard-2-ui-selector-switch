# node-red-dashboard-2-ui-selector-switch

A 3-position industrial selector switch widget (**slide** & **roto** modes) with independent latching, customizable colors/labels, and input feedback for **Node-RED Dashboard 2.0** (`@flowfuse/node-red-dashboard`).

## Features
- **Two display modes:** Linear 3-position slider (`slide`) and industrial rotary selector knob (`roto`).
- **Independent latching:** Configure left (-1) and right (1) positions independently as momentary (spring-return to 0) or latched.
- **Custom styling:** Custom titles, edge labels, status badge text, and active colors.
- **Flexible I/O:** Read feedback from any message property (`msg.payload`, `msg.key`, etc.) without feedback loops and emit custom typed values (`number`, `string`, `boolean`, `JSON`).

## Installation
Install via the Node-RED **Manage Palette** menu or run in your Node-RED user directory (`~/.node-red`):
```bash
npm install node-red-dashboard-2-ui-selector-switch
```
