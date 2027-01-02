<script setup lang="ts">
import ThemePostList from 'valaxy-theme-yun/components/YunPostList.vue'
import { useSiteStore } from 'valaxy'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

defineOptions({ inheritAttrs: false })
const route = useRoute()
const store = useSiteStore()
const series = [
  ['piaoxu', '飘絮'],
  ['shiyun', '诗云'],
  ['qingyu', '世界处处皆情语'],
]
const groups = computed(() => series.map(([slug, name]) => ({
  slug, name,
  posts: store.postList.filter(p => !p.hide && p.path?.startsWith('/posts/before-20/' + slug + '-'))
    .sort((a,b) => (a.path || '').localeCompare(b.path || '')),
})))
const others = computed(() => store.postList.filter(p => !p.hide && !p.path?.startsWith('/posts/before-20/')))
</script>

<template>
  <template v-if="route.path === '/posts/' || route.path === '/posts'">
    <ThemePostList v-if="others.length" :posts="others" />
    <main class="shelf">
      <h1>博客文章</h1>
      <section v-for="group in groups" :key="group.slug">
        <h2><a :href="'/before-20/' + group.slug + '/'">Before 20：{{ group.name }}</a></h2>
        <ol>
          <li v-for="post in group.posts" :key="post.path">
            <a :href="post.path?.replace(/\/?$/, '/')">{{ post.title }}</a>
          </li>
        </ol>
      </section>
    </main>
  </template>
  <ThemePostList v-else v-bind="$attrs" />
</template>

<style scoped>
.shelf { width: min(90vw, 680px); margin: auto; text-align: left; }
h1 { font: bold 24px/1.6 serif; }
section { margin: 1.6rem 0 2rem; }
h2 { font-size: clamp(16px, 2.3vw, 18px); font-weight: 600; color: var(--va-c-primary); }
ol { margin-top: .5rem; padding-left: 1.8rem; list-style: decimal-leading-zero; }
li::marker { color: #a67c52; font-size: .8rem; }
li { border-bottom: 1px solid #a67c5226; }
a { display: block; padding: .5rem .3rem; color: inherit; }
a:hover { color: var(--va-c-primary); text-decoration: underline; }
</style>
