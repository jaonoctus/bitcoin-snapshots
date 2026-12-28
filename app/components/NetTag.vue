<script setup lang="ts">
import type { Network } from '~/data/index'

defineProps<{ network: Network }>()
</script>

<template>
  <span class="net-tag" :class="network">{{ network }}</span>
</template>
