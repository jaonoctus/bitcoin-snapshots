<script setup lang="ts">
/** What the page is waiting for, right above the prompt like in Claude Code. Counts from when it appears. */
defineProps<{ label: string }>()

const frames = ['✢', '✳', '✶', '✻', '✽', '✻', '✶', '✳']
const frame = ref(4)
const seconds = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  const start = Date.now()
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  timer = setInterval(() => {
    if (!still) frame.value = (frame.value + 1) % frames.length
    seconds.value = Math.floor((Date.now() - start) / 1000)
  }, 150)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <p class="chat-spinner" role="status">
    <span class="chat-spinner-icon" aria-hidden="true">{{ frames[frame] }}</span>{{ label }}… <span class="chat-dim" aria-hidden="true">({{ seconds }}s)</span>
  </p>
</template>
