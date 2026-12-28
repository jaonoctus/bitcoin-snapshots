<script setup lang="ts">
import { guideAbout, guideTitles, type GuideId } from '~/data/guides'

const emit = defineEmits<{ open: [id: GuideId]; close: [] }>()
const theme = useTheme()

const sections: { title: string; ids: GuideId[] }[] = [
  { title: 'Use a snapshot', ids: ['assumeutxo', 'fastsync', 'utreexo'] },
  { title: 'Good to know', ids: ['torrents', 'filetypes'] },
]

const icon = (id: GuideId) => id === 'torrents' || id === 'filetypes' ? 'help' : id
</script>

<template>
  <ThemeDialog :title="themes[theme].help" @close="emit('close')">
    <div class="help">
      <section v-for="s in sections" :key="s.title">
        <h2>{{ s.title }}</h2>
        <ul>
          <li v-for="id in s.ids" :key="id">
            <button type="button" @click="emit('open', id)">
              <ThemeIcon :name="icon(id)" />
              <span><b>{{ guideTitles[id] }}</b>{{ guideAbout[id] }}</span>
            </button>
          </li>
        </ul>
      </section>
    </div>
  </ThemeDialog>
</template>
