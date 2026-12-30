<script setup lang="ts">
import type { Network } from '~/data/index'
import type { Snapshot, SnapshotType } from '~/data/catalog'
import type { GuideId } from '~/data/guides'
import { answer, commands, guideFor, suggest, type Panel, type Reply } from '~/data/chat'

const props = defineProps<{
  type: SnapshotType
  network: Network | null
  seeds: Record<string, number | null>
  seedsState: 'loading' | 'ready' | 'failed'
}>()
const emit = defineEmits<{ browse: [type: SnapshotType, network: Network | null] }>()

const theme = useTheme()

// ── Conversation ─────────────────────────────────────────────────────────────

let nextId = 0
const entry = (prompt: string, reply: Reply) => ({ id: nextId++, prompt, reply })

// Opens with the view in the URL, so shared links work and the list is in the server's HTML.
const log = shallowRef([
  entry(`/${props.type}${props.network ? ` ${props.network}` : ''}`, { kind: 'list', type: props.type, network: props.network }),
])
const logEl = ref<HTMLElement | null>(null)

async function run(prompt: string) {
  const reply = answer(prompt, props.network)
  if (reply.kind === 'help' || reply.kind === 'howto') { open(reply, prompt); return }
  panels.value = []
  if (reply.kind === 'clear') { log.value = []; focusInput(); return }
  if (reply.kind === 'list') emit('browse', reply.type, reply.network)
  await say(prompt, reply)
}

async function say(prompt: string, reply: Reply) {
  log.value = [...log.value, entry(prompt, reply)]
  await nextTick()
  logEl.value?.lastElementChild?.scrollIntoView({ block: 'start' })
}

// ── Panels: help, guides and details ─────────────────────────────────────────

// The last one is showing. A guide opened from another panel goes back to it.
const panels = shallowRef<Panel[]>([])
const panel = computed(() => panels.value.at(-1))
let asked = '' // what was typed to open the panel, if anything
let opener: HTMLElement | null = null

async function open(p: Panel, prompt = '') {
  if (!panel.value) opener = prompt ? null : document.activeElement as HTMLElement | null
  asked = prompt
  panels.value = [p]
  await nextTick()
  opener?.scrollIntoView({ block: 'nearest' }) // the panel is taller than the prompt
}

/** From the help or from the details of a snapshot. Closing the guide goes back there. */
function openGuide(id: GuideId, snapshot?: Snapshot) {
  panels.value = snapshot
    ? [{ kind: 'details', snapshot }, { kind: 'howto', id, snapshot }]
    : [{ kind: 'help', tab: 'guides' }, guideFor(id, props.network)]
}

async function close() {
  panels.value = panels.value.slice(0, -1)
  if (panel.value) return
  if (asked) await say(asked, { kind: 'closed', what: asked === '/help' ? 'Help' : 'Guide' })
  asked = ''
  await nextTick()
  if (opener?.isConnected) opener.focus({ preventScroll: true })
  else focusInput()
}

// ── Prompt ───────────────────────────────────────────────────────────────────

const input = ref('')
const inputEl = ref<HTMLInputElement | null>(null)
const menuEl = ref<HTMLElement | null>(null)
const menuClosed = ref(false)
const suggestions = computed(() => menuClosed.value ? [] : suggest(input.value))
const active = ref(-1)

const history: string[] = []
let historyAt = 0

/** Not on touch screens: the keyboard would open over the page. */
function focusInput() {
  if (matchMedia('(pointer: fine)').matches) inputEl.value?.focus({ preventScroll: true })
}
onMounted(focusInput)
// A command picked in a panel brings the prompt back.
watch(panel, (now) => { if (!now && !document.activeElement?.closest('.chat-scroll')) focusInput() }, { flush: 'post' })

function onInput() {
  menuClosed.value = false
  // Preselect a match, but not when nothing of the argument is typed yet: "/fastsync " alone is a full command.
  active.value = suggestions.value.length && !input.value.endsWith(' ') ? 0 : -1
}

function fill(text: string) {
  input.value = text
  onInput()
  inputEl.value?.focus()
}

function submit(text: string) {
  if (!text.trim()) return
  history.push(text.trim())
  historyAt = history.length
  input.value = ''
  active.value = -1
  run(text.trim())
}

function enter() {
  const typed = input.value.trim().toLowerCase()
  const choice = suggestions.value.find(s => s.text === typed) ?? suggestions.value[active.value]
  submit(choice?.text ?? input.value)
}

async function move(step: 1 | -1) {
  const count = suggestions.value.length
  if (count) {
    active.value = active.value < 0 ? (step > 0 ? 0 : count - 1) : (active.value + step + count) % count
    await nextTick()
    menuEl.value?.children[active.value]?.scrollIntoView({ block: 'nearest' })
  } else if (history.length) {
    historyAt = Math.min(Math.max(historyAt + step, 0), history.length)
    input.value = history[historyAt] ?? ''
    menuClosed.value = true
  }
}

function complete(event: KeyboardEvent) {
  const choice = suggestions.value[Math.max(active.value, 0)]
  if (!choice || choice.text === input.value) return // let Tab leave the field
  event.preventDefault()
  fill(choice.text)
}
</script>

<template>
  <main class="chat">
    <div class="chat-scroll">
      <header class="chat-welcome">
        <img src="/censorship.jpg" width="300" height="300" alt="Pin badge: The worst part of censorship is, followed by scribbled-out words">
        <div>
          <h1><span aria-hidden="true">✻</span> Bitcoin Snapshots</h1>
          <p>Skip most of the initial block download. Get a snapshot, load it, and your node starts near the tip.</p>
          <DonateText />
          <SupportersText class="chat-dim" />
        </div>
      </header>

      <div ref="logEl" role="log" aria-label="Conversation">
        <article v-for="e in log" :key="e.id" class="chat-entry">
          <p class="chat-prompt"><span aria-hidden="true">&gt; </span>{{ e.prompt }}</p>
          <ChatReply :reply="e.reply" :seeds="seeds" :seeds-state="seedsState" @run="run" @open="open" />
        </article>
      </div>
    </div>

    <ChatSpinner v-if="type !== 'utreexo' && seedsState === 'loading'" label="Asking trackers for seeds" />

    <div v-if="panel" class="chat-bottom">
      <ChatPanel
        :key="panels.length"
        :panel="panel"
        :nested="panels.length > 1"
        @close="close"
        @run="run"
        @guide="openGuide"
      />
    </div>

    <div v-else class="chat-bottom">
      <ul v-if="suggestions.length" id="chat-suggestions" ref="menuEl" class="chat-suggestions" role="listbox" aria-label="Suggestions">
        <li
          v-for="(s, i) in suggestions"
          :id="`chat-suggestion-${i}`"
          :key="s.text"
          role="option"
          :aria-selected="i === active"
          @mousedown.prevent
          @click="submit(s.text)"
        ><b>{{ s.text }}</b><span>{{ s.about }}</span></li>
      </ul>

      <form class="chat-input" @submit.prevent="enter">
        <span aria-hidden="true">&gt;</span>
        <input
          ref="inputEl"
          v-model="input"
          type="text"
          role="combobox"
          aria-label="Type a command"
          aria-autocomplete="list"
          aria-controls="chat-suggestions"
          :aria-expanded="suggestions.length > 0"
          :aria-activedescendant="suggestions.length && active >= 0 ? `chat-suggestion-${active}` : undefined"
          placeholder="Type / to browse snapshots, or ask how to use one"
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          enterkeyhint="send"
          @input="onInput"
          @keydown.up.prevent="move(-1)"
          @keydown.down.prevent="move(1)"
          @keydown.tab.exact="complete"
          @keydown.esc="menuClosed = true"
        >
      </form>

      <footer class="chat-status">
        <nav aria-label="Commands">
          <button v-for="c in commands" :key="c.name" type="button" @click="run(`/${c.name}`)">/{{ c.name }}</button>
        </nav>
        <label>Theme
          <select v-model="theme">
            <option v-for="(t, id) in themes" :key="id" :value="id">{{ t.label }}</option>
          </select>
        </label>
        <span>made by <a href="https://jaonoctus.dev" target="_blank" rel="noopener">jaonoctus</a> | <a href="https://github.com/jaonoctus/bitcoin-snapshots" target="_blank" rel="noopener noreferrer">github</a></span>
      </footer>
    </div>
  </main>
</template>
