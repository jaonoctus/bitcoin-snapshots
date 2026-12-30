<script setup lang="ts">
import type { Snapshot } from '~/data/catalog'

const props = defineProps<{ snapshot: Snapshot }>()

const dataUrl = ref('')
onMounted(async () => {
  const QRCode = await import('qrcode')
  // The string is uppercase bech32, so it fits the compact alphanumeric QR mode.
  dataUrl.value = await QRCode.toDataURL(props.snapshot.text!, { errorCorrectionLevel: 'L', margin: 2, scale: 6 })
})
</script>

<template>
  <img v-if="dataUrl" :src="dataUrl" :alt="`QR code for ${snapshot.name}`">
</template>
