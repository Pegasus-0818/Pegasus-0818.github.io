<script setup lang="ts">
import ThemeBanner from 'valaxy-theme-yun/components/YunBanner.vue'
import { onBeforeUnmount, ref } from 'vue'

const games = [
  ['2048', 'https://play2048.co/'],
  ['数独', 'https://sudoku.com/zh'],
  ['扫雷', 'https://minesweeper.cn/'],
]

const playing = ref(false)
const busy = ref(false)
const failed = ref(false)
let audio: AudioContext | undefined
let disposed = false

// 《云间》 — eight bars of broken chords and a pentatonic melody.
function createLoop(ctx: AudioContext) {
  const rate = 24000
  const step = 0.4
  const chords = [
    [41, 48, 57, 64], [43, 50, 59, 62], [40, 47, 55, 62], [45, 52, 60, 67],
    [41, 48, 57, 64], [38, 45, 53, 60], [43, 50, 57, 62], [36, 43, 52, 59],
  ]
  const tune = [
    [76, 0, 79, 81, 0, 79, 76, 0], [74, 0, 0, 67, 0, 72, 74, 0],
    [76, 0, 79, 0, 83, 0, 79, 0], [81, 0, 0, 76, 0, 72, 0, 0],
    [69, 0, 72, 76, 0, 79, 81, 0], [77, 0, 76, 74, 0, 0, 69, 0],
    [72, 0, 74, 0, 79, 0, 74, 0], [76, 0, 0, 72, 0, 0, 0, 0],
  ]
  const buffer = ctx.createBuffer(1, rate * step * 64, rate)
  const samples = buffer.getChannelData(0)
  function note(start: number, pitch: number, volume: number) {
    const omega = 2 * Math.PI * 440 * 2 ** ((pitch - 69) / 12)
    for (let i = 0; i < rate * 3; i++) {
      const t = i / rate
      const envelope = Math.min(1, t * 50, (3 - t) * 4) * Math.exp(-2 * t)
      // Wrap the decay into the next pass for a seamless loop.
      samples[(start * step * rate + i) % samples.length] += volume * envelope
        * (Math.sin(omega * t) + 0.18 * Math.sin(omega * 2 * t))
    }
  }
  chords.forEach((chord, bar) => {
    chord.forEach((pitch, i) => note(bar * 8 + i * 2, pitch, 0.09))
    tune[bar].forEach((pitch, i) => {
      if (pitch) note(bar * 8 + i, pitch, 0.105)
    })
  })
  const source = ctx.createBufferSource()
  source.buffer = buffer
  source.loop = true
  source.connect(ctx.destination)
  source.start()
}

async function toggleMusic() {
  busy.value = true
  failed.value = false
  try {
    if (!audio) {
      audio = new AudioContext()
      createLoop(audio)
      audio.onstatechange = () => { playing.value = audio?.state === 'running' }
    }
    if (playing.value) await audio.suspend()
    else await audio.resume()
    playing.value = audio.state === 'running'
  }
  catch {
    if (!disposed) {
      failed.value = true
      void audio?.close()
      audio = undefined
      playing.value = false
    }
  }
  finally {
    busy.value = false
  }
}

onBeforeUnmount(() => {
  disposed = true
  if (audio) {
    audio.onstatechange = null
    void audio.close()
  }
})
</script>

<template>
  <div class="sky-cover">
    <ThemeBanner />
    <nav class="sky-break" aria-label="主页音乐和小游戏">
      <button type="button" :disabled="busy" :aria-pressed="playing" @click="toggleMusic">
        <span aria-hidden="true">{{ playing ? 'Ⅱ' : '♫' }}</span>
        {{ failed ? '重试播放' : playing ? '暂停《云间》' : '播放《云间》' }}
      </button>
      <div class="games">
        <span>小游戏</span>
        <a v-for="[name, url] in games" :key="name" :href="url" target="_blank" rel="noopener noreferrer">
          {{ name }}<small aria-hidden="true">↗</small>
        </a>
      </div>
    </nav>
  </div>
</template>

<style scoped>
.sky-cover { position: relative; }
.sky-break, .games, button {
  display: flex;
  align-items: center;
  justify-content: center;
}
.sky-break {
  position: absolute;
  z-index: 5;
  top: 12%;
  left: 50%;
  transform: translateX(-50%);
  padding: 5px 12px 5px 5px;
  gap: 14px;
  color: #584432;
  background: #fffcf6f5;
  border: 1px solid #a67c5240;
  box-shadow: 0 6px 24px #60442312;
  border-radius: 28px;
  font-size: 14px;
  white-space: nowrap;
}
button {
  gap: 6px;
  padding: 0 12px;
  background: #805837;
  color: white;
  border-radius: 22px;
  cursor: pointer;
}
button[aria-pressed=true] { background: #38675e; }
.games > span { opacity: .78; margin-right: 6px; font-size: 12px; }
a, button { line-height: 40px; }
a { color: inherit; padding: 0 8px; border-radius: 12px; }
small { opacity: .65; margin-left: 2px; }
a:hover, a:focus-visible { background: #a67c5226; }
button:hover { filter: brightness(1.15); }
:global(html.dark .sky-break) { background: #292522f5; color: #f3dfc6; }
@media (max-width: 520px) {
  .sky-break { flex-direction: column; padding: 6px 12px 2px; gap: 0; top: 10%; }
  button { width: 100%; }
}
@media (max-height: 590px) {
  .sky-break { position: relative; width: fit-content; margin: 12px 0; top: auto; }
}
</style>
