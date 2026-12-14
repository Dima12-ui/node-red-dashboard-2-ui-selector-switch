<template>
  <div :style="{
    border: '2px solid #000000',
    padding: '10px 14px 12px 14px',
    borderRadius: '10px',
    backgroundColor: '#ffffff',
    fontFamily: 'Roboto, sans-serif',
    userSelect: 'none',
    width: '100%',
    boxSizing: 'border-box',
    opacity: isDisabled ? 0.55 : 1,
    pointerEvents: isDisabled ? 'none' : 'auto'
  }">
    <div style="text-align: center; font-size: 16px; font-weight: 700; color: #424242; margin-bottom: 10px;">
      {{ props.title || 'Управление приводом' }}
    </div>

    <div v-if="props.viewMode === 'roto'" 
      style="position: relative; width: 196px; height: 118px; margin: 0 auto; touch-action: none; cursor: pointer;"
      @pointerdown="onRotoDown" @pointermove="onRotoMove">
      <div :style="{ position: 'absolute', left: '0px', top: '36px', width: '56px', textAlign: 'right', fontSize: '12px', fontWeight: value === -1 ? '700' : '600', color: value === -1 ? activeColor : '#424242' }">
        {{ props.labelClose || 'Закр' }}
      </div>
      <div :style="{ position: 'absolute', left: '50%', top: '4px', transform: 'translateX(-50%)', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: value === 0 ? activeColor : '#757575' }"></div>
      <div :style="{ position: 'absolute', right: '0px', top: '36px', width: '56px', textAlign: 'left', fontSize: '12px', fontWeight: value === 1 ? '700' : '600', color: value === 1 ? activeColor : '#424242' }">
        {{ props.labelOpen || 'Откр' }}
      </div>
      <div :style="{ position: 'absolute', left: '60px', top: '28px', width: '7px', height: '7px', borderRadius: '50%', backgroundColor: value === -1 ? activeColor : '#9E9E9E' }"></div>
      <div :style="{ position: 'absolute', right: '60px', top: '28px', width: '7px', height: '7px', borderRadius: '50%', backgroundColor: value === 1 ? activeColor : '#9E9E9E' }"></div>
      <div :style="{ position: 'absolute', left: '50%', top: '22px', transform: 'translateX(-50%)', width: '76px', height: '76px', borderRadius: '50%', backgroundColor: '#e6e6e6', borderWidth: '3px', borderStyle: 'solid', borderColor: activeColor, boxShadow: '0 3px 8px rgba(0,0,0,0.28)', display: 'flex', alignItems: 'center', justifyContent: 'center' }">
        <div :style="{ width: '16px', height: '66px', borderRadius: '8px', backgroundColor: '#2b2b2b', position: 'relative', transform: knobTransform, transition: 'transform 0.14s ease' }">
          <div :style="{ position: 'absolute', top: '5px', left: '50%', transform: 'translateX(-50%)', width: '6px', height: '18px', borderRadius: '3px', backgroundColor: activeColor }"></div>
        </div>
      </div>
    </div>

    <div v-else style="padding: 4px 2px 0 2px;">
      <div style="position: relative; padding: 6px 0;">
        <div style="position: relative; height: 4px; background: #BDBDBD; border-radius: 2px; width: 100%;">
          <div style="position: absolute; left: 0; top: 50%; transform: translate(-50%, -50%); width: 8px; height: 8px; border-radius: 50%; background: #757575;"></div>
          <div style="position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 10px; height: 10px; border-radius: 50%; background: #424242;"></div>
          <div style="position: absolute; left: 100%; top: 50%; transform: translate(-50%, -50%); width: 8px; height: 8px; border-radius: 50%; background: #757575;"></div>
          <div :style="{ position: 'absolute', left: thumbLeft, top: '50%', transform: 'translate(-50%, -50%)', width: '24px', height: '24px', borderRadius: '50%', backgroundColor: activeColor, boxShadow: '0 2px 5px rgba(0,0,0,0.35)', transition: 'left 0.1s ease, background-color 0.15s ease', pointerEvents: 'none' }"></div>
        </div>
        <input type="range" min="-1" max="1" step="1" :value="value" :disabled="isDisabled"
          style="position: absolute; top: 0; left: -10px; width: calc(100% + 20px); height: 28px; opacity: 0; cursor: pointer; margin: 0;"
          @pointerdown="onSlideDown" @input="onSlideMove" />
      </div>
      <div style="display: flex; justify-content: space-between; margin-top: 8px; font-size: 13px; font-weight: 600; color: #424242;">
        <span>{{ props.labelClose || 'Закр (-1)' }}</span>
        <span>{{ props.labelOpen || 'Откр (1)' }}</span>
      </div>
    </div>

    <div style="display: flex; justify-content: center; margin-top: 6px;">
      <span :style="{ backgroundColor: chipBg, color: '#ffffff', fontSize: '11px', fontWeight: '700', padding: '4px 12px', borderRadius: '12px', letterSpacing: '0.5px', display: 'inline-block', transition: 'background-color 0.15s ease' }">
        {{ statusText }}
      </span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UISelectorSwitch',
  inject: ['$socket'],
  props: {
    id: { type: String, required: true },
    props: { type: Object, default: () => ({}) },
    state: { type: Object, default: () => ({ enabled: true, visible: true }) }
  },
  data() {
    return { value: 0, lastSent: 0, isPressed: false }
  },
  computed: {
    isDisabled() { return this.state && this.state.enabled === false },
    thumbLeft() { return this.value === -1 ? '0%' : (this.value === 1 ? '100%' : '50%') },
    knobTransform() { return this.value === -1 ? 'rotate(-45deg)' : (this.value === 1 ? 'rotate(45deg)' : 'rotate(0deg)') },
    activeColor() {
      if (this.value === -1) return this.props.colorClose || '#FB8C00'
      if (this.value === 1) return this.props.colorOpen || '#4CAF50'
      return this.props.colorStop || '#1976D2'
    },
    chipBg() {
      if (this.value === -1) return this.props.colorClose || '#FB8C00'
      if (this.value === 1) return this.props.colorOpen || '#4CAF50'
      return '#757575'
    },
    statusText() {
      if (this.value === -1) return this.props.statusClose || 'ЗАКРЫТИЕ'
      if (this.value === 1) return this.props.statusOpen || 'ОТКРЫТИЕ'
      return this.props.statusStop || 'СТОП'
    }
  },
  mounted() {
    window.addEventListener('pointerup', this.onRelease)
    window.addEventListener('pointercancel', this.onRelease)
    this.$socket.on('msg-input:' + this.id, this.onMsgInput)
  },
  beforeUnmount() {
    window.removeEventListener('pointerup', this.onRelease)
    window.removeEventListener('pointercancel', this.onRelease)
    this.$socket.off('msg-input:' + this.id, this.onMsgInput)
  },
  methods: {
    onMsgInput(msg) {
      if (msg && typeof msg._driveSync === 'number') {
        this.isPressed = false
        this.value = msg._driveSync
        this.lastSent = msg._driveSync
      }
    },
    sendValue(val) { this.$socket.emit('widget-action', this.id, { _driveState: val }) },
    applyValue(val) {
      this.value = val
      if (val !== this.lastSent) { this.lastSent = val; this.sendValue(val) }
    },
    onSlideDown(e) { if (!this.isDisabled) { this.isPressed = true; this.applyValue(Number(e.target.value)) } },
    onSlideMove(e) { if (!this.isDisabled) this.applyValue(Number(e.target.value)) },
    calcZone(e) {
      const el = e.currentTarget
      if (!el) return 0
      const r = el.getBoundingClientRect()
      const x = e.clientX - (r.left + r.width / 2)
      return x < -22 ? -1 : (x > 22 ? 1 : 0)
    },
    onRotoDown(e) { if (!this.isDisabled) { this.isPressed = true; this.applyValue(this.calcZone(e)) } },
    onRotoMove(e) { if (this.isPressed && !this.isDisabled) this.applyValue(this.calcZone(e)) },
    onRelease() {
      if (!this.isPressed) return
      this.isPressed = false
      if (this.value === -1 && this.props.latchClose) return
      if (this.value === 1 && this.props.latchOpen) return
      setTimeout(() => {
        if (!this.isPressed) {
          if (this.value === -1 && this.props.latchClose) return
          if (this.value === 1 && this.props.latchOpen) return
          this.applyValue(0)
        }
      }, 150)
    }
  }
}
</script>