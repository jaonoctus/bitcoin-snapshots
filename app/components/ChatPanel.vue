<script setup lang="ts">
import { magnetParts, type Snapshot } from '~/data/catalog'
import { commands, type Panel } from '~/data/chat'
import { guideAbout, guideSteps, guideTitles, type GuideId } from '~/data/guides'

/** Takes the place of the prompt, like /help in Claude Code. Works with the keyboard alone, and every key has a button. */
const props = defineProps<{ panel: Panel; nested?: boolean }>()
const emit = defineEmits<{ close: []; run: [command: string]; guide: [id: GuideId, snapshot?: Snapshot] }>()

const { copied, copy } = useCopy()

const steps = computed(() => props.panel.kind === 'howto' ? guideSteps(props.panel.id, props.panel.snapshot) : [])
const title = computed(() => {
  const p = props.panel
  return p.kind === 'help' ? 'Bitcoin Snapshots' : p.kind === 'howto' ? guideTitles[p.id] : p.snapshot.name
})
const tabs = computed(() => {
  const p = props.panel
  if (p.kind === 'help') return ['general', 'commands', 'guides']
  if (p.kind === 'howto') return steps.value.map((_, i) => String(i + 1))
  return p.snapshot.magnet ? ['general', 'trackers'] : ['general', 'string', 'qr code']
})
const index = ref(Math.max(tabs.value.indexOf(props.panel.tab ?? ''), 0))
const tab = computed(() => tabs.value[index.value]!)
const step = computed(() => steps.value[index.value])

/** What Enter copies on this tab. */
const copyable = computed(() => {
  const p = props.panel
  if (step.value?.cmd) return { label: 'copy command', text: step.value.cmd }
  if (p.kind !== 'details') return null
  if (tab.value === 'trackers') return { label: 'copy magnet', text: p.snapshot.magnet! }
  if (tab.value === 'string') return { label: 'copy', text: p.snapshot.text! }
  return null
})

/** Clicking a code block copies all of it, even if the mouse moved a little and selected some text. */
function copyBlock() {
  if (copyable.value) copy(copyable.value.text, copyable.value.text)
}

// ── Keyboard ─────────────────────────────────────────────────────────────────

const el = ref<HTMLElement | null>(null)
const body = ref<HTMLElement | null>(null)
const hasItems = ref(false)
const scrolls = ref(false)
const items = () => [...body.value?.querySelectorAll<HTMLElement>('.chat-item') ?? []]

/** After opening or switching: start at the top, on the first item if there is a list. */
function settle() {
  body.value?.scrollTo(0, 0)
  const first = items()[0]
  hasItems.value = !!first
  scrolls.value = !!body.value && body.value.scrollHeight > body.value.clientHeight + 1
  ;(first ?? el.value)?.focus({ preventScroll: true })
}
watch(index, settle, { flush: 'post' })

function turn(by: 1 | -1) {
  index.value = (index.value + by + tabs.value.length) % tabs.value.length
}

function move(by: 1 | -1) {
  const list = items()
  if (!list.length) { body.value?.scrollBy(0, by * 44); return }
  const at = list.indexOf(document.activeElement as HTMLElement)
  list[at < 0 ? 0 : (at + by + list.length) % list.length]?.focus()
}

function onKey(event: KeyboardEvent) {
  if (event.ctrlKey || event.metaKey || event.altKey) return
  if (event.key === 'Escape') emit('close')
  else if (event.key === 'ArrowLeft') turn(-1)
  else if (event.key === 'ArrowRight') turn(1)
  else if (event.key === 'ArrowUp') move(-1)
  else if (event.key === 'ArrowDown') move(1)
  // A focused link or button already has its own Enter.
  else if (event.key === 'Enter' && copyable.value && !(event.target as HTMLElement).closest('a, button')) copy(copyable.value.text, copyable.value.text)
  else return
  event.preventDefault()
}

// On the window, so the keys still work after a click in the conversation.
onMounted(() => { settle(); window.addEventListener('keydown', onKey) })
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <section ref="el" class="chat-panel" role="dialog" :aria-label="title" tabindex="-1">
    <header>
      <h2>{{ title }}</h2>
      <div v-if="tabs.length > 1" role="tablist" :aria-label="panel.kind === 'howto' ? 'Steps' : 'Sections'">
        <button
          v-for="(t, i) in tabs" :key="t" type="button" role="tab" tabindex="-1"
          :aria-selected="i === index" :aria-label="panel.kind === 'howto' ? `Step ${t}: ${steps[i]!.title}` : undefined"
          @click="i === index ? settle() : index = i"
        >{{ t }}</button>
      </div>
    </header>

    <div ref="body" class="chat-panel-body" :role="tabs.length > 1 ? 'tabpanel' : undefined">
      <template v-if="panel.kind === 'help'">
        <div v-if="tab === 'general'" class="chat-html">
          <p>Browse the snapshots with slash commands, then use the buttons next to each one to get it. Click its name to see the details.</p>
          <p>You can also ask in plain words, like "How do I use FastSync?". There is no AI here, only a page that looks like a chat.</p>
          <p><b>Shortcuts</b></p>
          <dl class="chat-facts">
            <div><dt>/</dt><dd>show commands</dd></div>
            <div><dt>tab</dt><dd>complete a command</dd></div>
            <div><dt>↑/↓</dt><dd>previous prompts</dd></div>
          </dl>
        </div>
        <ul v-else-if="tab === 'commands'">
          <li v-for="c in commands.filter(c => c.name !== 'help')" :key="c.name">
            <button type="button" class="chat-item" @click="emit('run', `/${c.name}`)"><b>/{{ c.name }}</b><span>{{ c.about }}</span></button>
          </li>
        </ul>
        <ul v-else>
          <li v-for="(about, id) in guideAbout" :key="id">
            <button type="button" class="chat-item" @click="emit('guide', id)"><b>{{ guideTitles[id] }}</b><span>{{ about }}</span></button>
          </li>
        </ul>
      </template>

      <div v-else-if="panel.kind === 'howto' && step" class="chat-html">
        <p v-if="panel.snapshot" class="chat-dim">{{ panel.snapshot.name }}</p>
        <h3>{{ steps.length > 1 ? `${index + 1}. ` : '' }}{{ step.title }}</h3>
        <!-- eslint-disable-next-line vue/no-v-html -->
        <div v-html="step.body" />
        <pre v-if="step.cmd" class="chat-cmd chat-copy" :class="{ copied: copied === copyable?.text }" title="Click to copy" @click="copyBlock"><span aria-hidden="true">$ </span>{{ step.cmd }}</pre>
        <template v-if="step.out">
          <p class="chat-dim">You should see something like:</p>
          <pre>{{ step.out }}</pre>
        </template>
        <!-- eslint-disable-next-line vue/no-v-html -->
        <div v-if="step.after" v-html="step.after" />
      </div>

      <template v-else-if="panel.kind === 'details'">
        <dl v-if="tab === 'general'" class="chat-facts">
          <div><dt>Network</dt><dd class="chat-net" :class="panel.snapshot.network">{{ panel.snapshot.network }}</dd></div>
          <div><dt>Height</dt><dd>{{ panel.snapshot.heightDisplay }}</dd></div>
          <div><dt>Best block</dt><dd><a :href="panel.snapshot.blockUrl" target="_blank" rel="noopener">{{ panel.snapshot.blockHash }}</a></dd></div>
          <div v-for="f in panel.snapshot.facts" :key="f.label"><dt>{{ f.label }}</dt><dd>{{ f.value }}</dd></div>
        </dl>
        <dl v-else-if="tab === 'trackers'" class="chat-facts">
          <div><dt>Info hash</dt><dd>{{ magnetParts(panel.snapshot.magnet!).infoHash }}</dd></div>
          <div><dt>Trackers</dt><dd><div v-for="t in magnetParts(panel.snapshot.magnet!).trackers" :key="t">{{ t }}</div></dd></div>
        </dl>
        <pre v-else-if="tab === 'string'" class="chat-copy" :class="{ copied: copied === copyable?.text }" title="Click to copy" @click="copyBlock">{{ panel.snapshot.text }}</pre>
        <div v-else class="chat-qr"><QrCode :snapshot="panel.snapshot" /></div>
      </template>
    </div>

    <footer class="chat-keys">
      <span v-if="hasItems" class="chat-keyboard">↑/↓ to navigate</span>
      <span v-else-if="scrolls" class="chat-keyboard">↑/↓ to scroll</span>
      <span v-if="hasItems" class="chat-keyboard">Enter to select</span>
      <button v-else-if="copyable" type="button" tabindex="-1" @click="copy(copyable.text, copyable.text)"><template v-if="copied === copyable.text">Copied!</template><template v-else><span class="chat-keyboard">Enter to </span>{{ copyable.label }}</template></button>
      <span v-if="tabs.length > 1"><button type="button" tabindex="-1" aria-label="Previous" @click="turn(-1)">←</button>/<button type="button" tabindex="-1" aria-label="Next" @click="turn(1)">→</button> to switch</span>
      <button v-if="panel.kind === 'details'" type="button" @click="emit('guide', panel.snapshot.type, panel.snapshot)">how to use</button>
      <button type="button" @click="emit('close')"><span class="chat-keyboard">Esc to </span>{{ nested ? 'go back' : 'close' }}</button>
    </footer>
  </section>
</template>
