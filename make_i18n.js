const fs = require('fs');
const lt = String.fromCharCode(60), gt = String.fromCharCode(62);

const enJson = {
  "ui-selector-switch": {
    "label": {
      "name": "Name", "group": "Group", "size": "Size",
      "viewMode": "Display Mode", "slide": "slide — linear slider", "roto": "roto — rotary selector",
      "title": "Title", "topic": "Topic", "inProperty": "Input Property", "outProperty": "Output Property",
      "labelClose": "Left (-1): Label", "latchClose": "Latched", "statusClose": "Left: Badge", "ioClose": "Left: In / Out",
      "statusStop": "Center (0): Badge", "ioStop": "Center: In / Out",
      "labelOpen": "Right (1): Label", "latchOpen": "Latched", "statusOpen": "Right: Badge", "ioOpen": "Right: In / Out"
    }
  }
};

const ruJson = {
  "ui-selector-switch": {
    "label": {
      "name": "Имя", "group": "Группа", "size": "Размер",
      "viewMode": "Вид", "slide": "slide — ползунковый", "roto": "roto — поворотный",
      "title": "Заголовок", "topic": "Topic", "inProperty": "Входное поле", "outProperty": "Выходное поле",
      "labelClose": "Лево (-1): метка", "latchClose": "с фиксацией", "statusClose": "Лево: плашка", "ioClose": "Лево: вход/выход",
      "statusStop": "Центр (0): плашка", "ioStop": "Центр: вход/выход",
      "labelOpen": "Право (1): метка", "latchOpen": "с фиксацией", "statusOpen": "Право: плашка", "ioOpen": "Право: вход/выход"
    }
  }
};

fs.writeFileSync('nodes/locales/en-US/ui-selector-switch.json', JSON.stringify(enJson, null, 2));
fs.writeFileSync('nodes/locales/ru/ui-selector-switch.json', JSON.stringify(ruJson, null, 2));

const enHelp = `${lt}script type="text/html" data-help-name="ui-selector-switch"${gt}
${lt}p${gt}A 3-position industrial selector switch widget (${lt}b${gt}slide${lt}/b${gt} &amp; ${lt}b${gt}roto${lt}/b${gt} modes) with independent latching and input feedback for Node-RED Dashboard 2.0.${lt}/p${gt}
${lt}h3${gt}Inputs${lt}/h3${gt}${lt}dl class="message-properties"${gt}${lt}dt${gt}payload ${lt}span class="property-type"${gt}number | string${lt}/span${gt}${lt}/dt${gt}${lt}dd${gt}Synchronizes the switch position without re-emitting an output message.${lt}/dd${gt}${lt}/dl${gt}
${lt}h3${gt}Outputs${lt}/h3${gt}${lt}dl class="message-properties"${gt}${lt}dt${gt}payload ${lt}span class="property-type"${gt}number | string | boolean | object${lt}/span${gt}${lt}/dt${gt}${lt}dd${gt}Emits the configured typed value for Left (-1), Center (0), or Right (1) states.${lt}/dd${gt}${lt}/dl${gt}
${lt}/script${gt}`;

const ruHelp = `${lt}script type="text/html" data-help-name="ui-selector-switch"${gt}
${lt}p${gt}Трёхпозиционный промышленный переключатель (${lt}b${gt}slide${lt}/b${gt} — ползунковый и ${lt}b${gt}roto${lt}/b${gt} — поворотный) с независимой фиксацией крайних положений и обратной связью по входу для Node-RED Dashboard 2.0.${lt}/p${gt}
${lt}h3${gt}Входы${lt}/h3${gt}${lt}dl class="message-properties"${gt}${lt}dt${gt}payload ${lt}span class="property-type"${gt}number | string${lt}/span${gt}${lt}/dt${gt}${lt}dd${gt}Синхронизирует положение переключателя без повторной отправки сообщения на выход.${lt}/dd${gt}${lt}/dl${gt}
${lt}h3${gt}Выходы${lt}/h3${gt}${lt}dl class="message-properties"${gt}${lt}dt${gt}payload ${lt}span class="property-type"${gt}number | string | boolean | object${lt}/span${gt}${lt}/dt${gt}${lt}dd${gt}Отправляет настроенное значение при переключении в Левое (-1), Центральное (0) или Правое (1) положение.${lt}/dd${gt}${lt}/dl${gt}
${lt}/script${gt}`;

fs.writeFileSync('nodes/locales/en-US/ui-selector-switch.html', enHelp);
fs.writeFileSync('nodes/locales/ru/ui-selector-switch.html', ruHelp);

let html = fs.readFileSync('nodes/ui-selector-switch.html', 'utf8');
html = html.split(lt + 'script type="text/html" data-help-name')[0];
const map = [
  ['for="node-input-name">Имя', 'for="node-input-name" data-i18n="ui-selector-switch.label.name">'],
  ['for="node-input-group">Группа', 'for="node-input-group" data-i18n="ui-selector-switch.label.group">'],
  ['<label>Размер', '<label data-i18n="ui-selector-switch.label.size">'],
  ['for="node-input-viewMode">Вид', 'for="node-input-viewMode" data-i18n="ui-selector-switch.label.viewMode">'],
  ['value="slide">slide — ползунковый', 'value="slide" data-i18n="ui-selector-switch.label.slide">'],
  ['value="roto">roto — поворотный', 'value="roto" data-i18n="ui-selector-switch.label.roto">'],
  ['for="node-input-title">Заголовок', 'for="node-input-title" data-i18n="ui-selector-switch.label.title">'],
  ['for="node-input-topic">Topic', 'for="node-input-topic" data-i18n="ui-selector-switch.label.topic">'],
  ['for="node-input-inProperty">Входное поле', 'for="node-input-inProperty" data-i18n="ui-selector-switch.label.inProperty">'],
  ['for="node-input-outProperty">Выходное поле', 'for="node-input-outProperty" data-i18n="ui-selector-switch.label.outProperty">'],
  ['for="node-input-labelClose">Лево (-1): метка', 'for="node-input-labelClose" data-i18n="ui-selector-switch.label.labelClose">'],
  ['> с фиксацией</label>', '> <span data-i18n="ui-selector-switch.label.latchClose"></span></label>'],
  ['for="node-input-statusClose">Лево: плашка', 'for="node-input-statusClose" data-i18n="ui-selector-switch.label.statusClose">'],
  ['<label>Лево: вход/выход', '<label data-i18n="ui-selector-switch.label.ioClose">'],
  ['for="node-input-statusStop">Центр (0): плашка', 'for="node-input-statusStop" data-i18n="ui-selector-switch.label.statusStop">'],
  ['<label>Центр: вход/выход', '<label data-i18n="ui-selector-switch.label.ioStop">'],
  ['for="node-input-labelOpen">Право (1): метка', 'for="node-input-labelOpen" data-i18n="ui-selector-switch.label.labelOpen">'],
  ['for="node-input-statusOpen">Право: плашка', 'for="node-input-statusOpen" data-i18n="ui-selector-switch.label.statusOpen">'],
  ['<label>Право: вход/выход', '<label data-i18n="ui-selector-switch.label.ioOpen">']
];
map.forEach(([a, b]) => { html = html.replace(a, b); });
fs.writeFileSync('nodes/ui-selector-switch.html', html);

const host = ['raw', 'github', 'usercontent.com'].join('.');
const imgRaw = 'https://' + host + '/Dima12-ui/node-red-dashboard-2-ui-selector-switch/main/examples.png';
const readme = `# node-red-dashboard-2-ui-selector-switch

A 3-position industrial selector switch widget (**slide** & **roto** modes) with independent latching, customizable colors/labels, and input feedback for **Node-RED Dashboard 2.0** (\`@flowfuse/node-red-dashboard\`).

Трёхпозиционный промышленный переключатель (**ползунковый** и **поворотный** режимы) с независимой фиксацией крайних положений, настройкой цветов/подписей и обратной связью по входу для **Node-RED Dashboard 2.0**.

## Examples / Примеры отображения

![Selector Switch Examples](${imgRaw})

## Installation / Установка

Install via the Node-RED **Manage Palette** menu or run in your Node-RED user directory (\`~/.node-red\`):

\`\`\`bash
npm install node-red-dashboard-2-ui-selector-switch
\`\`\`

## Features & Configuration / Возможности и настройки

* **Display Mode / Вид (\`slide\` / \`roto\`):**
  * \`slide\` — 3-position linear slider with center detent (recommended grid size: \`3x2\` or \`3x3\`).
  * \`roto\` — Industrial rotary selector knob with \`-45° / 0° / +45°\` rotation (recommended grid size: \`3x3\`).
* **Independent Latching / Независимая фиксация:**
  * Enable **Latched (с фиксацией)** separately for Left (\`-1\`) and Right (\`1\`) positions. Unchecked positions act as momentary spring-return buttons returning to Center (\`0\`) on release.
* **Custom Styling / Внешний вид:**
  * Configure widget title, left/right scale labels, status badge text, and active colors for all three positions.
* **Flexible Input & Output / Гибкий вход и выход:**
  * **Input Property:** Read feedback from \`msg.payload\`, \`msg.key\`, or any custom property to synchronize the switch state without triggering an output loop.
  * **Output Property & Typed Values:** Emit \`number\`, \`string\`, \`boolean\`, or \`JSON\` values to any message property with an optional \`msg.topic\`.
`;
fs.writeFileSync('README.md', readme);
console.log('ALL_UPDATED_OK');
