<script setup lang="ts">
import type { Snapshot } from '~/data/catalog'

defineProps<{ snapshot: Snapshot }>()
const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <ThemeDialog :title="snapshot.name" class="qr" @close="emit('close')">
    <QrCode :snapshot="snapshot" />
  </ThemeDialog>
</template>
