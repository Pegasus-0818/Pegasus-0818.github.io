<script setup lang="ts">
import { computed, ref } from 'vue'
import { useSiteConfig, useSiteStore } from 'valaxy'
import tracks from '../tracks.json'

const site = useSiteConfig()
const store = useSiteStore()
const posts = computed(() => store.postList.filter(p => !p.hide).slice(0, 4))
const games = [
  ['2048', '合并数字，挑战更高分', 'https://play2048.co/', '2ⁿ'],
  ['数独', '用 1 到 9 填满九宫格', 'https://sudoku.com/zh', '▦'],
  ['扫雷', '从数字推理地雷的位置', 'https://minesweeper.cn/', '✳'],
]
const player = ref<HTMLAudioElement>()
const index = ref(0)
const current = computed(() => tracks[index.value])
const playing = ref(false)
const error = ref(false)
const source = computed(() => 'https://commons.wikimedia.org/wiki/File:' + current.value.path.split('/').pop())
function select(i: number) {
  index.value = (i + tracks.length) % tracks.length
  error.value = false
  const el = player.value!
  el.src = '/music/' + current.value.id + '.mp3'
  el.play().catch(() => {}) // Media failures are handled by the error event.
}
function fallback() {
  const el = player.value!
  if (!el.error) return
  if (el.src.includes('upload.wikimedia.org')) {
    error.value = true
    return
  }
  const path = current.value.path
  el.src = 'https://upload.wikimedia.org/wikipedia/commons/transcoded/' + path + '/' + path.split('/').pop() + '.mp3'
  el.play().catch(() => {})
}
</script>

<template>
  <main class="folio">
    <header>
      <img :src="site.author.avatar" alt="" width="84" height="84">
      <div>
        <h1>{{ site.author.name }}</h1>
        <p>{{ site.subtitle }}</p>
      </div>
      <nav>
        <a href="/about/">关于我</a><a href="/cv/">简历</a>
        <a v-for="s in site.social" :key="s.link" :href="s.link">{{ s.name === 'Email' ? '邮件' : s.name }} ↗</a>
      </nav>
    </header>
    <section class="studio" aria-label="唱片架">
      <div class="cover" :class="{ piano: index > 1 }">
        <div class="disc" :class="{ spin: playing }"></div>
        <div class="sleeve">
          <small>TM &nbsp; / &nbsp; 0{{ index + 1 }}</small>
          <strong>{{ index > 1 ? 'Piano' : 'Jazz' }}</strong>
          <div class="keys"></div>
        </div>
      </div>
      <div class="deck">
        <h2>唱片架 <small>LISTEN</small></h2>
        <button v-for="(t,i) in tracks" :key="t.id" :aria-pressed="index === i" @click="select(i)">
          <span>{{ index === i && playing ? '♫' : '▷' }}</span>
          <b>{{ t.title }}</b><small>{{ t.genre }}</small><time>{{ t.time }}</time>
        </button>
        <audio ref="player" controls preload="none" src="/music/tiger.mp3"
          @playing="playing = true" @pause="playing = false" @ended="select(index+1)"
          @error="fallback" />
        <p aria-live="polite">{{ current.artist }} · <a :href="source" target="_blank" rel="noopener">录音来源 ↗</a>
          · <a v-if="current.url" :href="current.url" target="_blank" rel="noopener">{{ current.license }}</a><span v-else>{{ current.license }}</span>
        </p>
        <p v-if="error" role="alert">暂时无法播放，请点击录音来源或选择另一首。</p>
      </div>
    </section>
    <section>
      <h2>项目 <small>PROJECTS</small></h2>
      <a class="project" href="https://github.com/Pegasus-0818/Pegasus-0818.github.io" target="_blank" rel="noopener">
        <span class="mark">&lt;/&gt;</span>
        <div><h3>天马要行空 · 个人网站</h3><p>用 Valaxy 和 Yun 主题搭建，发布在 GitHub Pages。</p></div>
        <span>查看源码 ↗</span>
      </a>
    </section>
    <section v-if="posts.length">
      <h2>最近文章 <small>NOTES</small></h2>
      <a v-for="p in posts" :key="p.path" class="project" :href="p.path">{{ p.title }} ↗</a>
    </section>
    <section>
      <h2>小游戏 <small>PLAY</small></h2>
      <div class="games">
        <a v-for="[name,desc,link,icon] in games" :key="name" :href="link" target="_blank" rel="noopener noreferrer">
          <span>{{ icon }}</span><h3>{{ name }} ↗</h3><p>{{ desc }}</p>
        </a>
      </div>
    </section>
  </main>
  <YunFooter />
</template>
<style scoped>
.folio {
  --ink:#332d28; --muted:#72655b; --line:#93755640; --accent:#954327; --paper:#fffaf2;
  width:min(1020px,90%); margin:0 auto; padding:96px 0 56px; color:var(--ink);
  text-align:left; font:15px/1.6 system-ui,sans-serif;
}
:global(html.dark) .folio { --ink:#f3e7d6; --muted:#c5bbaa; --line:#eee3ce36; --accent:#fda87f; --paper:#27241f; }
header,nav,h2,.project {display:flex;align-items:center;gap:20px}
header {flex-wrap:wrap;margin-bottom:36px}
img {border-radius:50%;background:#fff}
nav {margin-left:auto;flex-wrap:wrap;font-size:14px}
a {color:inherit}
a:hover,.deck a {color:var(--accent)}
h1,h2,h3 {font-family:Georgia,"Songti SC",SimSun,serif;font-weight:700}
h1 {font-size:clamp(29px,4vw,40px);letter-spacing:.06em}
h2 {font-size:24px;gap:14px;margin-bottom:14px}
h3 {font-size:19px}
small,time {font:12px monospace;color:var(--muted)}
h2 small {letter-spacing:.18em}
p {color:var(--muted);font-size:14px}
section+section {margin-top:38px}
.studio {display:grid;grid-template-columns:44% 56%;border-radius:22px;overflow:hidden;background:var(--paper);border:1px solid var(--line)}
.cover {position:relative;background:linear-gradient(130deg,#f8dec2,#c5906d);display:flex;align-items:center;isolation:isolate}
.disc,.sleeve {position:absolute;aspect-ratio:1}
.disc {width:62%;right:6%;border-radius:50%;background:radial-gradient(circle,#201f1d 2%,#f3ba67 2.3% 19%,transparent 19.3%),conic-gradient(#ffffff03,#ffffff35,#0000,#ffffff2e,#0000),repeating-radial-gradient(#191917 0 2px,#32312e 2px 3px);box-shadow:5px 9px 16px #40241350}
.spin {animation:turn 6s linear infinite}
@keyframes turn {to{transform:rotate(360deg)}}
.sleeve {width:61%;left:8%;background:#ab3e20;color:#ffedc4;box-shadow:0 10px 25px #42261555;overflow:hidden;container-type:inline-size}
.sleeve small {position:absolute;top:8%;left:9%;color:inherit;letter-spacing:.15em}
.sleeve strong {position:absolute;top:14%;left:7%;font:italic bold 36cqw Georgia;letter-spacing:-.09em}
.keys {position:absolute;inset:59% -10% -20%;background:repeating-linear-gradient(90deg,#ffedc4 0 6%,#241e1c 6% 9%);transform:rotate(-14deg)}
.piano {background:linear-gradient(140deg,#d3e5dc,#73928a)}
.piano .sleeve {background:#25534e}
.piano strong {font-size:31cqw}
.deck {padding:30px 7%;min-width:0}
button {width:100%;display:grid;grid-template-columns:18px 1fr auto auto;gap:12px;align-items:center;text-align:left;color:inherit;padding:12px 0;border-bottom:1px solid var(--line);cursor:pointer}
button:hover,button[aria-pressed=true]{color:var(--accent)}
button b {font-weight:550}
audio {width:100%;display:block;margin:20px 0 12px;height:42px}
.deck p {font-size:12px}
.project,.games a {padding:22px;border:1px solid var(--line);border-radius:16px;background:var(--paper)}
.project span:last-child {margin-left:auto;font-size:14px;white-space:nowrap}
.mark,.games span {font: bold 28px Georgia;color:var(--accent)}
.games {display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.games span {float:right}
.games a:hover,.project:hover {border-color:var(--accent)}
@media(max-width:800px){
  .folio {padding-top:70px}
  nav {width:100%;gap:14px}
  .studio,.games {grid-template-columns:1fr}
  .cover {height:min(68vw,340px)}
  .disc,.sleeve {width:min(52vw,270px)}
  .disc {right:15%}
  .sleeve {left:14%}
  .deck {padding:20px}
  button {gap:6px;font-size:14px}
  .mark {display:none}
  .project {flex-wrap:wrap;gap:6px}
  header {gap:12px;margin-bottom:22px}
  img {width:60px;height:60px}
  header div {flex:1}
  header p {font-size:12px}
}
@media(prefers-reduced-motion:reduce){.spin{animation:none}}
</style>
