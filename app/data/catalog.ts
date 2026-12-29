import { assumeUtxoGroups, fastSyncGroups, utreexoGroups, type Network } from './index'

export type SnapshotType = 'assumeutxo' | 'fastsync' | 'utreexo'

/** One row of the explorer, whatever its type. */
export interface Snapshot {
  type: SnapshotType
  network: Network
  name: string
  note: string
  since?: { label: string; url: string }
  height: number
  heightDisplay: string
  blockUrl: string
  blockHash: string
  size?: number
  magnet?: string
  /** Day the torrent was published here (YYYY-MM-DD). */
  added?: string
  url?: string
  /** The UTREEXO1... string. */
  text?: string
  blockDate?: string
  facts: { label: string; value: string; mono?: boolean }[]
}

export const networks: Network[] = ['mainnet', 'testnet4', 'testnet3', 'signet']

export const types: Record<SnapshotType, { label: string; kind: string; trust: string; safe: boolean }> = {
  assumeutxo: { label: 'Assume UTXO', kind: '.dat file', trust: 'Checked by your node', safe: true },
  fastsync: { label: 'FastSync', kind: '.tar.zst folder', trust: 'You trust the provider', safe: false },
  utreexo: { label: 'Utreexo', kind: 'text string', trust: 'You trust the provider', safe: false },
}

export const typeKeys = Object.keys(types) as SnapshotType[]

const hashFromUrl = (url: string) => url.split('/').pop()!

export const snapshots: Snapshot[] = [
  ...assumeUtxoGroups.flatMap(g => g.entries.map((e): Snapshot => ({
    type: 'assumeutxo', network: g.network, name: e.file, note: '', since: e.since,
    height: e.height, heightDisplay: e.heightDisplay, blockUrl: e.blockUrl, blockHash: hashFromUrl(e.blockUrl),
    size: e.size, magnet: e.magnet, added: e.added, url: e.url,
    facts: [
      { label: 'Hash serialized', value: e.hashSerialized, mono: true },
      { label: 'Chain txs', value: e.chainTxs },
      ...(e.supply ? [{ label: 'Supply', value: `${e.supply} BTC` }] : []),
    ],
  }))),
  ...fastSyncGroups.flatMap(g => g.entries.map((e): Snapshot => ({
    type: 'fastsync', network: g.network, name: e.file, note: e.note,
    height: e.height, heightDisplay: e.heightDisplay, blockUrl: e.blockUrl, blockHash: hashFromUrl(e.blockUrl),
    size: e.size, magnet: e.magnet, added: e.added, url: e.url,
    facts: [
      { label: 'MuHash ends in', value: e.muhash.join(' '), mono: true },
      { label: 'TxOuts', value: e.txouts },
      { label: 'Supply', value: `${e.supply} BTC` },
    ],
  }))),
  ...utreexoGroups.flatMap(g => g.entries.map((e): Snapshot => ({
    type: 'utreexo', network: g.network, name: e.name, note: e.note,
    height: e.height, heightDisplay: e.heightDisplay, blockUrl: e.blockUrl, blockHash: hashFromUrl(e.blockUrl),
    size: e.snapshot.length, text: e.snapshot, blockDate: e.blockDate,
    facts: [
      { label: 'Block date', value: e.blockDate },
      { label: 'Leaves', value: e.leaves },
      { label: 'Roots', value: String(e.roots) },
    ],
  }))),
]

export function formatSize(bytes?: number) {
  if (!bytes) return 'unknown'
  if (bytes >= 1e9) return `${(bytes / 1e9).toFixed(1)} GB`
  if (bytes >= 1e6) return `${Math.round(bytes / 1e6)} MB`
  return `${(bytes / 1e3).toFixed(1)} kB`
}

export function magnetParts(magnet: string) {
  const params = new URL(magnet).searchParams
  return {
    infoHash: (params.get('xt') ?? '').replace('urn:btih:', '').toLowerCase(),
    trackers: params.getAll('tr'),
  }
}
