<script setup lang="ts">
defineProps<{ title: string }>()
const emit = defineEmits<{ close: [] }>()

const el = ref<HTMLDialogElement | null>(null)
onMounted(() => el.value?.showModal())
</script>

<template>
  <dialog ref="el" class="window dialog" :aria-label="title" @close="emit('close')" @click.self="el?.close()">
    <div class="dialog-inner">
      <div class="title-bar">
        <h2>{{ title }}</h2>
        <button type="button" class="title-close" aria-label="Close" @click="el?.close()">×</button>
      </div>
      <slot :close="() => el?.close()" />
    </div>
  </dialog>
</template>
