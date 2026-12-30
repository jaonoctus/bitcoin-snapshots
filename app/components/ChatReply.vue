<script setup lang="ts">
import { formatSize, magnetParts, snapshots, types, type Snapshot } from '~/data/catalog'
import { guideFor, type Panel, type Reply } from '~/data/chat'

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
  if (props.seedsState === 'loading') return '...'
  return props.seeds[magnetParts(s.magnet!).infoHash] ?? '?'
}
</script>

<template>
  <div class="chat-reply">
    <template v-if="reply.kind === 'list'">
      <div class="chat-say">
        <h2>{{ types[reply.type].label }} <small>{{ types[reply.type].kind }}</small></h2>
        <p :class="types[reply.type].safe ? 'chat-ok' : 'chat-warn'">{{ types[reply.type].trust }}</p>
        <TypeAbout :type="reply.type" />
        <p class="chat-actions"><button type="button" @click="emit('open', guideFor(reply.type, reply.network))">how to use</button></p>
      </div>
      <div class="chat-tool">
        <p><b>List</b>({{ reply.type }}{{ reply.network ? `, ${reply.network}` : '' }})</p>
        <div class="chat-out">
          <p v-if="!items.length">No snapshots here. <button type="button" @click="emit('run', `/${reply.type}`)">/{{ reply.type }}</button> shows all networks.</p>
          <p v-else>Found {{ items.length }} {{ items.length === 1 ? 'snapshot' : 'snapshots' }}</p>
          <!-- A table where it fits, and a list on small screens. The roles keep it a table for screen readers in both. -->
          <table v-if="items.length" class="chat-files" role="table">
            <thead role="rowgroup">
              <tr role="row">
                <th role="columnheader">Name</th>
                <th role="columnheader">Network</th>
                <th role="columnheader">Size</th>
                <th v-if="reply.type !== 'utreexo'" role="columnheader">Seeds</th>
                <th v-if="reply.type === 'assumeutxo'" role="columnheader">Since</th>
                <th role="columnheader">Get it</th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              <tr v-for="s in items" :key="s.name" role="row">
                <th scope="row" role="rowheader"><button type="button" class="chat-name" title="Show details" @click="emit('open', { kind: 'details', snapshot: s })">{{ s.name }}</button><p v-if="!s.since && s.note" class="chat-note">{{ s.note }}</p></th>
                <td role="cell" class="chat-net" :class="s.network">{{ s.network }}</td>
                <td role="cell" class="chat-nowrap">{{ formatSize(s.size) }}</td>
                <td v-if="reply.type !== 'utreexo'" role="cell" class="chat-nowrap">{{ seedsLabel(s) }}<span class="chat-narrow">{{ seedsLabel(s) === 1 ? ' seed' : ' seeds' }}</span></td>
                <td v-if="reply.type === 'assumeutxo'" role="cell">
                  <template v-if="s.since"><span class="chat-narrow">since </span><a :href="s.since.url" rel="nofollow noopener" target="_blank">{{ s.since.label }}</a></template>
                </td>
                <td role="cell" class="chat-get">
                  <div class="chat-actions">
                    <template v-if="s.magnet">
                      <a
                        class="main"
                        :href="s.magnet"
                        :aria-label="`Magnet link for ${s.name}`"
                        title="Click to open in your torrent app. Right-click to copy the link."
                        @contextmenu.prevent="copy(s.name, s.magnet)"
                      >{{ copied === s.name ? 'copied!' : 'magnet' }}</a>
                      <a :href="s.url" target="_blank" rel="noopener" :aria-label="`Direct download of ${s.name}`">direct</a>
                    </template>
                    <template v-else>
                      <button type="button" class="main" :aria-label="`Copy ${s.name}`" @click="copy(s.name, s.text!)">{{ copied === s.name ? 'copied!' : 'copy' }}</button>
                      <button type="button" :aria-label="`QR code for ${s.name}`" @click="emit('open', { kind: 'details', snapshot: s, tab: 'qr code' })">qr code</button>
                    </template>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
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
