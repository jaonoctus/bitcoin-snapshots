<script setup lang="ts">
import { snapshots, types, type Snapshot } from '~/data/catalog'
import { guideSteps, guideTitles, type GuideId } from '~/data/guides'

const props = defineProps<{ guide: GuideId; snapshot?: Snapshot }>()
const emit = defineEmits<{ close: [] }>()

const choices = computed(() => snapshots.filter(s => s.type === props.guide))
const fileName = ref(props.snapshot?.name)
const steps = computed(() => guideSteps(props.guide, choices.value.find(s => s.name === fileName.value)))
const index = ref(0)
const step = computed(() => steps.value[index.value]!)
const { copied, copy } = useCopy()
const theme = useTheme()

const page = ref<HTMLElement | null>(null)
watch(index, () => page.value?.scrollTo(0, 0))
</script>

<template>
  <ThemeDialog v-slot="{ close }" :title="guideTitles[guide]" class="wizard" @close="emit('close')">
    <div class="wizard-main">
      <aside class="wizard-side">
        <ol>
          <li v-for="(s, i) in steps" :key="s.title">
            <button type="button" :aria-current="i === index ? 'step' : undefined" @click="index = i">{{ s.title }}</button>
          </li>
        </ol>
      </aside>

      <div ref="page" class="wizard-page">
        <label v-if="choices.length > 1" class="wizard-file">
          File
          <select v-model="fileName">
            <option v-for="c in choices" :key="c.name" :value="c.name">{{ c.name }}</option>
          </select>
        </label>
        <p v-if="steps.length > 1" class="wizard-count">Step {{ index + 1 }} of {{ steps.length }}</p>
        <h3>{{ step.title }}</h3>
        <!-- eslint-disable-next-line vue/no-v-html -->
        <div v-html="step.body" />
        <div v-if="step.cmd" class="cmd">
          <pre><span aria-hidden="true">$ </span>{{ step.cmd }}</pre>
          <button type="button" class="btn" @click="copy(step.cmd, step.cmd)">{{ copied === step.cmd ? 'Copied!' : 'Copy' }}</button>
        </div>
        <template v-if="step.out">
          <p class="out-label">You should see something like:</p>
          <pre class="out">{{ step.out }}</pre>
        </template>
        <!-- eslint-disable-next-line vue/no-v-html -->
        <div v-if="step.after" v-html="step.after" />
      </div>
    </div>

    <div class="wizard-buttons">
      <button v-if="steps.length > 1" type="button" class="btn back" :disabled="index === 0" @click="index--">{{ themes[theme].back }}</button>
      <button v-if="index < steps.length - 1" type="button" class="btn btn-default next" @click="index++">{{ themes[theme].next }}</button>
      <button v-else type="button" class="btn btn-default" @click="close()">{{ steps.length > 1 ? themes[theme].finish : 'OK' }}</button>
    </div>
  </ThemeDialog>
</template>
