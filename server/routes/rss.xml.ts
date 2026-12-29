import { formatSize, magnetParts, snapshots, types } from '../../app/data/catalog'

const site = 'https://bitcoin-snapshots.jaonoctus.dev'

const escapes: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }
const xml = (text: string) => text.replace(/[&<>"]/g, c => escapes[c]!)
const rfc822 = (day: string) => new Date(day).toUTCString()

/**
 * RSS feed for torrent clients, built from the catalog: a new torrent there is a new item here.
 * The magnet is both the link and the enclosure, because clients differ in which one they read.
 */
export default defineEventHandler((event) => {
  const items = snapshots
    .flatMap(s => s.magnet && s.added ? [{ ...s, magnet: s.magnet, added: s.added }] : [])
    .sort((a, b) => b.added.localeCompare(a.added))

  const body = items.map((s) => {
    const { label, trust } = types[s.type]
    const description = [
      `${label} snapshot of ${s.network} at height ${s.heightDisplay}`,
      s.since ? `Bitcoin Core ${s.since.label} or newer` : s.note,
      formatSize(s.size),
      trust,
      ...s.facts.map(f => `${f.label}: ${f.value}`),
      `Block: ${s.blockHash}`,
    ].join('. ')

    return `    <item>
      <title>${xml(`${s.name} [${label}, ${s.network}]`)}</title>
      <link>${xml(s.magnet)}</link>
      <guid isPermaLink="false">${magnetParts(s.magnet).infoHash}</guid>
      <pubDate>${rfc822(s.added)}</pubDate>
      <category>${xml(label)}</category>
      <category>${s.network}</category>
      <description>${xml(description)}</description>
      <enclosure url="${xml(s.magnet)}" length="${s.size ?? 0}" type="application/x-bittorrent" />
    </item>`
  }).join('\n')

  setHeader(event, 'Content-Type', 'application/rss+xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Bitcoin Snapshots</title>
    <link>${site}/</link>
    <atom:link href="${site}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Torrents of Bitcoin UTXO snapshots: Assume UTXO and FastSync, for every network.</description>
    <language>en</language>
    <lastBuildDate>${rfc822(items[0]!.added)}</lastBuildDate>
    <ttl>60</ttl>
${body}
  </channel>
</rss>
`
})
