<script setup lang="ts">
import type { Network } from '~/data/index'
import { magnetParts, networks, snapshots, typeKeys, types, type Snapshot, type SnapshotType } from '~/data/catalog'
import { type GuideId } from '~/data/guides'

const theme = useTheme()

useHead({
  htmlAttrs: { 'data-theme': theme },
  title: 'Bitcoin UTXO Snapshots - Fast IBD via Assume UTXO & FastSync Torrents',
  meta: [
    { name: 'description', content: 'Download Bitcoin UTXO snapshots for fast initial block download. Verified Assume UTXO .dat files hardcoded in Bitcoin Core, FastSync .tar.zst torrents, and Utreexo strings for mainnet, testnet3, testnet4, and signet.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://bitcoin-snapshots.jaonoctus.dev/' },
    { property: 'og:title', content: 'Bitcoin UTXO Snapshots - Assume UTXO & FastSync Torrents' },
    { property: 'og:description', content: 'Download Bitcoin UTXO snapshots for fast initial block download. Verified Assume UTXO .dat files hardcoded in Bitcoin Core, FastSync .tar.zst torrents, and Utreexo strings for mainnet, testnet3, testnet4, and signet.' },
    { property: 'og:image', content: 'https://bitcoin-snapshots.jaonoctus.dev/censorship.jpg' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:image', content: 'https://bitcoin-snapshots.jaonoctus.dev/censorship.jpg' },
    { name: 'twitter:title', content: 'Bitcoin UTXO Snapshots - Assume UTXO & FastSync Torrents' },
    { name: 'twitter:description', content: 'Download Bitcoin UTXO snapshots for fast initial block download. Verified Assume UTXO .dat files hardcoded in Bitcoin Core, FastSync .tar.zst torrents, and Utreexo strings for mainnet, testnet3, testnet4, and signet.' },
  ],
  link: [
    { rel: 'canonical', href: 'https://bitcoin-snapshots.jaonoctus.dev/' },
    { rel: 'alternate', type: 'application/rss+xml', title: 'Bitcoin Snapshots torrents', href: '/rss.xml' },
  ],
})

// ── Filters, kept in the URL so a view can be shared ─────────────────────────

const route = useRoute()
const router = useRouter()

const defaultType: SnapshotType = 'assumeutxo'
const type = computed(() => typeKeys.find(t => t === route.query.type) ?? defaultType)
const network = computed(() => networks.find(n => n === route.query.network) ?? null)

const filter = (t: SnapshotType, n: Network | null) => snapshots.filter(s => s.type === t && (!n || s.network === n))
const visible = computed(() => filter(type.value, network.value))

function browse(t: SnapshotType, n: Network | null) {
  // Not every type has every network, so never open an empty folder.
  const net = n && filter(t, n).length ? n : null
  router.replace({ query: { type: t === defaultType ? undefined : t, network: net ?? undefined } })
}

// ── Selection ────────────────────────────────────────────────────────────────

// Shallow, so that comparing with the plain objects in `snapshots` works.
const picked = shallowRef<Snapshot | null>(null)
const selected = computed(() => picked.value && visible.value.includes(picked.value) ? picked.value : visible.value[0] ?? null)
const sheetOpen = ref(false) // small screens show the details as a bottom sheet

function select(s: Snapshot) {
  picked.value = s
  sheetOpen.value = true
}

// ── Seeders ──────────────────────────────────────────────────────────────────

const seeds = ref<Record<string, number | null>>({})
const seedsState = ref<'loading' | 'ready' | 'failed'>('loading')

onMounted(async () => {
  try {
    seeds.value = await $fetch<Record<string, number | null>>('/api/seeders', {
      method: 'POST',
      body: { magnets: snapshots.flatMap(s => s.magnet ?? []) },
    })
    seedsState.value = 'ready'
  } catch {
    seedsState.value = 'failed'
  }
})

const totalSeeds = computed(() => visible.value.reduce((sum, s) => sum + (s.magnet ? seeds.value[magnetParts(s.magnet).infoHash] ?? 0 : 0), 0))

// ── Windows ──────────────────────────────────────────────────────────────────

const guide = shallowRef<{ id: GuideId; snapshot?: Snapshot } | null>(null)
const qr = shallowRef<Snapshot | null>(null)
const helpOpen = ref(false)

function openGuide(id: GuideId) {
  const snapshot = selected.value?.type === id
    ? selected.value
    : snapshots.find(s => s.type === id && s.network === network.value) ?? snapshots.find(s => s.type === id)
  guide.value = { id, snapshot }
}
</script>

<template>
  <div class="desktop">
    <main class="window app">
      <div class="title-bar">
        <ThemeIcon name="bitcoin" />
        <h1>Bitcoin Snapshots</h1>
      </div>

      <nav class="toolbar" aria-label="Snapshot types, RSS feed and help">
        <button v-for="t in typeKeys" :key="t" type="button" :aria-pressed="type === t" @click="browse(t, network)">
          <ThemeIcon :name="t" /><span>{{ types[t].label }} <small>{{ filter(t, network).length }}</small></span>
        </button>
        <a class="toolbar-end" href="/rss.xml" target="_blank" title="RSS feed: add this link to your torrent app to get new snapshots">
          <ThemeIcon name="rss" /><span>RSS</span>
        </a>
        <button type="button" aria-haspopup="dialog" @click="helpOpen = true">
          <ThemeIcon name="help" /><span>Help</span>
        </button>
      </nav>

      <div class="address">
        <div class="address-box">
          <ThemeIcon name="folder" />
          <button type="button" @click="browse(defaultType, null)">{{ themes[theme].root }}</button>
          {{ themes[theme].separator }}<button type="button" @click="browse(type, null)">{{ types[type].label }}</button>
          <template v-if="network">{{ themes[theme].separator }}<span>{{ network }}</span></template>
        </div>
      </div>

      <aside class="info-bar" aria-label="Support this project">
        <ThemeIcon name="shield-warn" />
        <p>
          <b>I personally pay $12/month to keep these snapshots free.</b>
          Even $1 counts:
          ⚡ <a href="lightning:snapshots@ln.jaonoctus.dev">snapshots@ln.jaonoctus.dev</a>
        </p>
      </aside>

      <section class="supporters" aria-labelledby="supporters-title">
        <ThemeIcon name="star" />
        <h2 id="supporters-title">Supporters</h2>
        <div class="marquee">
          <!-- Two copies make the loop seamless. The second is hidden from screen readers and the tab order. -->
          <p v-for="n in 2" :key="n" :aria-hidden="n === 2 || undefined">
            Shout out to
            <a href="https://x.com/rusty_twit" target="_blank" rel="noopener noreferrer" :tabindex="n === 2 ? -1 : undefined">Rusty Russell</a>
            and
            <a href="https://x.com/evankaloudis" target="_blank" rel="noopener noreferrer" :tabindex="n === 2 ? -1 : undefined">Evan Kaloudis</a>
            for donating and keeping this project running in previous years.
            <b>Are you seeding? Thank you too!</b>
          </p>
        </div>
      </section>

      <div class="body">
        <div class="side">
          <div class="side-box side-intro">
            <img src="/censorship.jpg" width="300" height="300" alt="Pin badge: The worst part of censorship is, followed by scribbled-out words">
            <p>Skip most of the initial block download. Get a snapshot, load it, and your node starts near the tip.</p>
          </div>

          <nav class="side-box side-networks" aria-label="Network">
            <h2>Networks</h2>
            <ul>
              <li>
                <button type="button" :aria-pressed="!network" @click="browse(type, null)">
                  <ThemeIcon name="folder" />all networks <small>{{ filter(type, null).length }}</small>
                </button>
              </li>
              <li v-for="n in networks" :key="n">
                <button type="button" :aria-pressed="network === n" :disabled="!filter(type, n).length" @click="browse(type, n)">
                  <ThemeIcon name="folder" /><NetTag :network="n" /> <small>{{ filter(type, n).length }}</small>
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div class="content">
          <SnapshotList
            :type="type"
            :items="visible"
            :selected="selected"
            :seeds="seeds"
            :seeds-state="seedsState"
            @select="select"
            @guide="openGuide(type)"
            @qr="qr = $event"
          />
          <SnapshotDetails
            v-if="selected"
            :key="selected.type"
            :class="{ open: sheetOpen }"
            :snapshot="selected"
            @close="sheetOpen = false"
          />
        </div>
      </div>

      <footer class="status">
        <span>{{ visible.length }} {{ visible.length === 1 ? 'snapshot' : 'snapshots' }}</span>
        <span v-if="type !== 'utreexo' && seedsState === 'ready'">{{ totalSeeds }} {{ totalSeeds === 1 ? 'seed' : 'seeds' }}</span>
        <label class="theme">
          Theme
          <select v-model="theme">
            <option v-for="(t, id) in themes" :key="id" :value="id">{{ t.label }}</option>
          </select>
        </label>
        <span class="made">
          made by <a href="https://jaonoctus.dev" target="_blank" rel="noopener">jaonoctus</a> with <span class="love">love</span>
          | <a href="https://github.com/jaonoctus/bitcoin-snapshots" target="_blank" rel="noopener noreferrer">github</a>
        </span>
      </footer>
    </main>

    <!-- Stays open under a guide, so closing the guide returns to the topics. -->
    <HelpDialog v-if="helpOpen" @open="openGuide" @close="helpOpen = false" />
    <GuideWizard v-if="guide" :guide="guide.id" :snapshot="guide.snapshot" @close="guide = null" />
    <QrDialog v-if="qr" :snapshot="qr" @close="qr = null" />
  </div>
</template>
