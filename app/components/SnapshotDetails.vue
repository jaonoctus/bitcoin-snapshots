<script setup lang="ts">
import { magnetParts, type Snapshot } from '~/data/catalog'

const props = defineProps<{ snapshot: Snapshot }>()
const emit = defineEmits<{ close: [] }>()

const tab = ref<'general' | 'source'>('general')
const magnet = computed(() => props.snapshot.magnet ? magnetParts(props.snapshot.magnet) : null)
const sourceLabel = computed(() => magnet.value ? 'Trackers' : 'String')
</script>

<template>
  <section class="details" :aria-label="`Details of ${snapshot.name}`">
    <div class="tabs" role="tablist">
      <button type="button" role="tab" :aria-selected="tab === 'general'" @click="tab = 'general'">General</button>
      <button type="button" role="tab" :aria-selected="tab === 'source'" @click="tab = 'source'">{{ sourceLabel }}</button>
      <button type="button" class="title-close details-close" aria-label="Close details" @click="emit('close')">×</button>
    </div>

    <div class="details-body" role="tabpanel">
      <div class="details-title">
        <strong>{{ snapshot.name }}</strong>
        <NetTag :network="snapshot.network" />
      </div>

      <dl v-if="tab === 'general'" class="facts">
        <div class="wide"><dt>Best block</dt><dd class="mono"><a :href="snapshot.blockUrl" target="_blank" rel="noopener">{{ snapshot.blockHash }}</a></dd></div>
        <div v-for="f in snapshot.facts.filter(f => f.mono)" :key="f.label" class="wide"><dt>{{ f.label }}</dt><dd class="mono">{{ f.value }}</dd></div>
        <div><dt>Height</dt><dd>{{ snapshot.heightDisplay }}</dd></div>
        <div v-for="f in snapshot.facts.filter(f => !f.mono)" :key="f.label"><dt>{{ f.label }}</dt><dd>{{ f.value }}</dd></div>
      </dl>

      <dl v-else-if="magnet" class="facts">
        <div class="wide"><dt>Info hash</dt><dd class="mono">{{ magnet.infoHash }}</dd></div>
        <div class="wide"><dt>Trackers</dt><dd class="mono"><div v-for="t in magnet.trackers" :key="t">{{ t }}</div></dd></div>
      </dl>

      <p v-else class="mono utreexo-text">{{ snapshot.text }}</p>
    </div>
  </section>
</template>
