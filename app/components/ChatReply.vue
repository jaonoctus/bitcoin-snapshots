<script setup lang="ts">
import { formatSize, magnetParts, snapshots, types, type Snapshot } from '~/data/catalog'
import type { Panel, Reply } from '~/data/chat'

const props = defineProps<{
  reply: Reply
  seeds: Record<string, number | null>
  seedsState: 'loading' | 'ready' | 'failed'
}>()
const emit = defineEmits<{ run: [command: string]; open: [panel: Panel] }>()

const { copied, copy } = useCopy()


const items = computed(() => {
  const r = props.reply
  return r.kind === 'list' ? snapshots.filter(s => s.type === r.type && (!r.network || s.network === r.network)) : []
})

function seedsLabel(s: Snapshot) {
  const n = props.seeds[magnetParts(s.magnet!).infoHash]
  if (n == null) return 'seeds unknown'
  return `${n} ${n === 1 ? 'seed' : 'seeds'}`
}
</script>

<template>
  <div class="chat-reply">
    <template v-if="reply.kind === 'list'">
      <div class="chat-say">
        <h2>{{ types[reply.type].label }} <small>{{ types[reply.type].kind }}</small></h2>
        <p :class="types[reply.type].safe ? 'chat-ok' : 'chat-warn'">{{ types[reply.type].trust }}</p>
        <TypeAbout :type="reply.type" />
      </div>
      <div class="chat-tool">
        <p><b>List</b>({{ reply.type }}{{ reply.network ? `, ${reply.network}` : '' }})</p>
        <div class="chat-out">
          <p v-if="!items.length">No snapshots here. <button type="button" @click="emit('run', `/${reply.type}`)">/{{ reply.type }}</button> shows all networks.</p>
          <p v-else>
            Found {{ items.length }} {{ items.length === 1 ? 'snapshot' : 'snapshots' }}
            <span v-if="reply.type !== 'utreexo' && seedsState === 'loading'" class="chat-wait">Asking trackers for seeds...</span>
          </p>
          <ul class="chat-files">
            <li v-for="s in items" :key="s.name">
              <h3>{{ s.name }}</h3>
              <p class="chat-dim">
                <span class="chat-net" :class="s.network">{{ s.network }}</span>
                · {{ formatSize(s.size) }}
                <template v-if="s.magnet && seedsState !== 'loading'"> · {{ seedsLabel(s) }}</template>
                <template v-if="s.since"> · since <a :href="s.since.url" rel="nofollow noopener" target="_blank">{{ s.since.label }}</a></template>
                <template v-else-if="s.note"> · {{ s.note }}</template>
              </p>
              <p class="chat-actions">
                <template v-if="s.magnet">
                  <a class="main" :href="s.magnet" :aria-label="`Magnet link for ${s.name}`">magnet</a>
                  <button type="button" :aria-label="`Copy magnet link for ${s.name}`" @click="copy(s.name, s.magnet)">{{ copied === s.name ? 'copied!' : 'copy magnet' }}</button>
                  <a :href="s.url" target="_blank" rel="noopener" :aria-label="`Direct download of ${s.name}`">direct</a>
                </template>
                <template v-else>
                  <button type="button" class="main" :aria-label="`Copy ${s.name}`" @click="copy(s.name, s.text!)">{{ copied === s.name ? 'copied!' : 'copy' }}</button>
                  <button type="button" :aria-label="`QR code for ${s.name}`" @click="emit('open', { kind: 'details', snapshot: s, tab: 'qr code' })">qr code</button>
                </template>
                <button type="button" :aria-label="`Details of ${s.name}`" @click="emit('open', { kind: 'details', snapshot: s })">details</button>
                <button type="button" :aria-label="`How to use ${s.name}`" @click="emit('open', { kind: 'howto', id: s.type, snapshot: s })">how to use</button>
              </p>
            </li>
          </ul>
        </div>
      </div>
    </template>

    <div v-else-if="reply.kind === 'donate'" class="chat-say"><DonateText /><SupportersText /></div>

    <div v-else-if="reply.kind === 'rss'" class="chat-say">
      <p>Add this link to your torrent app to get new snapshots: <a href="/rss.xml" target="_blank">https://bitcoin-snapshots.jaonoctus.dev/rss.xml</a></p>
    </div>

    <p v-else-if="reply.kind === 'closed'" class="chat-closed chat-dim">{{ reply.what }} dismissed</p>

    <div v-else class="chat-say">
      <p>I don't know <b>{{ reply.text }}</b>. There is no AI here, only a page that looks like a chat. Try <button type="button" @click="emit('run', '/help')">/help</button>.</p>
    </div>
  </div>
</template>
