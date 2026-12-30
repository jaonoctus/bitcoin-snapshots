import type { Network } from './index'
import { networks, snapshots, typeKeys, types, type Snapshot, type SnapshotType } from './catalog'
import type { GuideId } from './guides'

/** What the page answers to one line typed in the chat theme. There is no AI behind it, only the rules below. */
export type Reply =
  | { kind: 'list'; type: SnapshotType; network: Network | null }
  | { kind: 'donate' | 'rss' }
  | { kind: 'closed'; what: string }
  | { kind: 'unknown'; text: string }

/** Opens over the prompt instead of adding to the conversation. `tab` is the one to start on. */
export type Panel = { tab?: string } & (
  | { kind: 'help' }
  | { kind: 'howto'; id: GuideId; snapshot?: Snapshot }
  | { kind: 'details'; snapshot: Snapshot }
)

/** Slash commands move between the snapshot lists, show the RSS feed, clear the conversation or show the help. Actions on one snapshot are buttons next to it. */
export const commands: { name: string; about: string; args?: string[] }[] = [
  ...typeKeys.map(t => ({
    name: t,
    about: `List ${types[t].label} snapshots (${types[t].kind})`,
    args: networks.filter(n => snapshots.some(s => s.type === t && s.network === n)),
  })),
  { name: 'rss', about: 'Get new snapshots in your torrent app' },
  { name: 'clear', about: 'Clear the conversation' },
  { name: 'help', about: 'Show commands and guides' },
]

/** Menu entries for what is typed so far: commands first, then the networks of a command. */
export function suggest(input: string): { text: string; about?: string }[] {
  const [, name, arg] = /^\/(\S*)(?:\s+(.*))?$/.exec(input.toLowerCase()) ?? []
  if (name === undefined) return []
  if (!/\s/.test(input)) {
    return commands.filter(c => c.name.startsWith(name)).map(c => ({ text: `/${c.name}`, about: c.about }))
  }
  const args = commands.find(c => c.name === name)?.args ?? []
  return args.filter(a => a.includes(arg ?? '')).map(a => ({ text: `/${name} ${a}` }))
}

/** The snapshot a guide uses as its example. The torrent and file type guides need none. */
export function guideFor(id: GuideId, network: Network | null): Panel {
  const all = snapshots.filter(s => s.type === id)
  return { kind: 'howto', id, snapshot: all.find(s => s.network === network) ?? all[0] }
}

/** `network` is the one being looked at, so that a plain "how do I use this" stays on it. */
export function answer(input: string, network: Network | null): Reply | Panel | { kind: 'clear' } {
  const text = input.trim().toLowerCase()
  const unknown: Reply = { kind: 'unknown', text: input.trim() }

  if (text.startsWith('/')) {
    const [name, arg, ...rest] = text.slice(1).split(/\s+/)
    if (name === 'help') return { kind: 'help' }
    if (name === 'clear') return { kind: 'clear' }
    if (name === 'rss') return { kind: 'rss' }
    const type = typeKeys.find(t => t === name)
    const net = networks.find(n => n === arg) ?? null
    return type && !rest.length && (!arg || net) ? { kind: 'list', type, network: net } : unknown
  }

  // Plain words: look for the few things this page knows about.
  const snapshot = snapshots.find(s => text.includes(s.name))
  if (snapshot) return { kind: 'howto', id: snapshot.type, snapshot }
  const net = networks.find(n => text.includes(n)) ?? null
  const type = typeKeys.find(t => text.replace(/[\s-]/g, '').includes(t)) ?? null
  if (/\b(donat\w*|support|sponsor|tip)\b/.test(text)) return { kind: 'donate' }
  if (/\brss\b|\bfeed\b/.test(text)) return { kind: 'rss' }
  if (/\bfile ?types?\b/.test(text)) return guideFor('filetypes', null)
  if (/\btorrents?\b|\bseed(ing)?\b|\bmagnets?\b/.test(text)) return guideFor('torrents', null)
  if (/\b(how|guide|use|load|restore|install|unpack)\b/.test(text)) return type ? guideFor(type, net ?? network) : { kind: 'help' }
  if (type || net) return { kind: 'list', type: type ?? 'assumeutxo', network: net }
  if (/\bhelp\b/.test(text)) return { kind: 'help' }
  return unknown
}
