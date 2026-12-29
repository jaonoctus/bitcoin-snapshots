<script setup lang="ts">
import { formatSize, magnetParts, types, type Snapshot, type SnapshotType } from '~/data/catalog'

defineProps<{
  type: SnapshotType
  items: Snapshot[]
  selected: Snapshot | null
  seeds: Record<string, number | null>
  seedsState: 'loading' | 'ready' | 'failed'
}>()

const emit = defineEmits<{
  select: [snapshot: Snapshot]
  guide: []
  qr: [snapshot: Snapshot]
}>()

const { copied, copy } = useCopy()
const theme = useTheme()
</script>

<template>
  <header class="type-head" :class="type">
    <ThemeIcon :name="type" />
    <div class="type-text">
      <h2>{{ types[type].label }} <small>{{ types[type].kind }}</small></h2>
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
    </div>
    <span class="trust">
      <ThemeIcon :name="types[type].safe ? 'shield-ok' : 'shield-warn'" />{{ types[type].trust }}
    </span>
    <button type="button" class="btn" @click="emit('guide')">How to use</button>
  </header>

  <div class="list" :class="{ 'no-seeds': type === 'utreexo' }">
    <div class="list-head" aria-hidden="true">
      <span>Name</span><span>Network</span><span class="num">Size</span><span v-if="type !== 'utreexo'" class="num">Seeds</span><span>Get it</span>
    </div>

    <ul>
      <li
        v-for="s in items"
        :key="s.name"
        class="row"
        :class="{ selected: selected?.name === s.name }"
        @click="emit('select', s)"
      >
        <div class="cell-name">
          <ThemeIcon :name="s.type" />
          <div>
            <button type="button" class="row-name" :aria-pressed="selected?.name === s.name">{{ s.name }}</button>
            <div class="row-note">
              <template v-if="s.since">since <a :href="s.since.url" rel="nofollow noopener" target="_blank">{{ s.since.label }}</a></template>
              <template v-else>{{ s.note }}</template>
            </div>
          </div>
        </div>
        <div class="cell-net"><NetTag :network="s.network" /></div>
        <div class="cell-size num">{{ formatSize(s.size) }}</div>
        <div v-if="s.magnet" class="cell-seeds num">
          <span v-if="seedsState === 'loading'" class="dim">...</span>
          <span v-else-if="seeds[magnetParts(s.magnet).infoHash] == null" class="dim" title="No tracker answered">?</span>
          <b v-else class="seeds">{{ seeds[magnetParts(s.magnet).infoHash] }}</b>
          <span class="only-small">&nbsp;{{ seeds[magnetParts(s.magnet).infoHash] === 1 ? 'seed' : 'seeds' }}</span>
        </div>
        <div class="cell-get" @click.stop>
          <template v-if="s.magnet">
            <a
              class="btn"
              :href="s.magnet"
              :aria-label="`Magnet link for ${s.name}`"
              title="Click to open in your torrent app. Right-click to copy the link."
              @contextmenu.prevent="copy(s.name, s.magnet)"
            ><img v-if="theme === 'xp'" src="/icon-magnet.gif" alt="" width="12" height="12"><ThemeIcon v-else name="magnet" />{{ copied === s.name ? 'Copied!' : 'Magnet' }}</a>
            <a class="btn" :href="s.url" target="_blank" rel="noopener" :aria-label="`Direct download of ${s.name}`">Direct</a>
          </template>
          <template v-else>
            <button type="button" class="btn" @click="copy(s.name, s.text!)">{{ copied === s.name ? 'Copied!' : 'Copy' }}</button>
            <button type="button" class="btn" @click="emit('qr', s)">QR code</button>
          </template>
        </div>
      </li>
    </ul>

    <p v-if="!items.length" class="empty">This folder is empty. Pick another network.</p>
  </div>
</template>
