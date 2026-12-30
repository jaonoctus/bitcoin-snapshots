<script setup lang="ts">
import type { SnapshotType } from '~/data/catalog'

defineProps<{ type: SnapshotType }>()
</script>

<template>
  <p v-if="type === 'assumeutxo'">
    Bitcoin Core checks the file against a hash in its own source code. <b>Recommended.</b>
  </p>
  <p v-else-if="type === 'fastsync'">
    <a href="https://docs.btcpayserver.org/Docker/fastsync/#what-are-the-downsides-of-fast-sync" target="_blank" rel="noopener noreferrer">Less secure</a>:
    your node does not check the UTXO set, so compare it with a friend's.
  </p>
  <p v-else>
    One short string, nothing to download. It leads to the roots hardcoded in Floresta.
  </p>
</template>
