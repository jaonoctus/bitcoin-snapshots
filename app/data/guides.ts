import type { Snapshot, SnapshotType } from './catalog'

export interface GuideStep {
  title: string
  /** Static HTML written in this file, never user input. */
  body: string
  cmd?: string
  out?: string
  after?: string
}

export type GuideId = SnapshotType | 'torrents' | 'filetypes'

export const guideTitles: Record<GuideId, string> = {
  assumeutxo: 'Restore Assume UTXO',
  fastsync: 'Unpack FastSync',
  utreexo: 'About Utreexo',
  torrents: 'How torrents work',
  filetypes: 'File types',
}

export const guideAbout: Record<GuideId, string> = {
  assumeutxo: 'Load a .dat file into Bitcoin Core and let it check the whole chain in the background.',
  fastsync: 'Check the signature, unpack the folder, and compare the UTXO set with a friend before going online.',
  utreexo: 'What the string is, how fresh it should be, and how it was checked.',
  torrents: 'Why magnets are faster than direct downloads, and why seeding matters.',
  filetypes: 'What .dat, .tar.zst, .sha512sum.txt and .asc files are for.',
}

const cliFlag = { mainnet: '', testnet4: ' -testnet4', testnet3: ' -testnet', signet: ' -signet' }

const link = (url: string, text: string) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`

function assumeUtxo(s: Snapshot): GuideStep[] {
  const cli = `bitcoin-cli${cliFlag[s.network]}`
  return [
    {
      title: 'Start your node',
      body: `<p>You need Bitcoin Core <b>${s.since?.label}</b> or newer: that is the first release with the hash of this file in its source code.</p>`,
      cmd: `bitcoind${cliFlag[s.network]}`,
    },
    {
      title: 'Wait for the headers',
      body: `<p>Run this until <b>headers</b> reaches at least ${s.heightDisplay} and <b>blocks</b> starts going up.</p>`,
      cmd: `${cli} getblockchaininfo`,
      out: `{\n  "headers": ${s.height},\n  "blocks": 0,\n  ...\n}`,
    },
    {
      title: 'Disconnect from the network',
      body: '<p>Pause block download while the snapshot loads.</p>',
      cmd: `${cli} setnetworkactive false`,
    },
    {
      title: 'Load the snapshot',
      body: '<p>Change the path to where you saved the file. Your node hashes the contents and refuses the file if it does not match.</p>',
      cmd: `${cli} -rpcclienttimeout=0 loadtxoutset /path/to/${s.name}`,
      after: '<p><code>-rpcclienttimeout=0</code> stops the command from timing out during the load. After it, your node syncs from the snapshot height.</p>',
    },
    {
      title: 'Reconnect',
      body: '<p>Turn the network back on.</p>',
      cmd: `${cli} setnetworkactive true`,
    },
    {
      title: 'Check both chain states',
      body: '<p>You should see two. The snapshot one is ready to use. The other checks the whole chain from the first block, in the background.</p>',
      cmd: `${cli} getchainstates`,
      out: `{\n  "headers": ${s.height},\n  "chainstates": [\n    {\n      "blocks": 12045,\n      "validated": true,\n      ...\n    },\n    {\n      "blocks": ${s.height},\n      "snapshot_blockhash": "${s.blockHash}",\n      "validated": false,\n      ...\n    }\n  ]\n}`,
      after: '<p>Done. Please keep seeding the file.</p>',
    },
  ]
}

function fastSync(s: Snapshot): GuideStep[] {
  const archive = `${s.name}.tar.zst`
  const datadir = `-datadir=$HOME/bitcoin-${s.network}`
  const muhashEnd = s.facts.find(f => f.label === 'MuHash ends in')!.value.replaceAll(' ', '').toLowerCase()
  return [
    {
      title: 'Know what you are trusting',
      body: `<p>Your node checks the block headers, but it takes the UTXO set (who owns which coins) as it is. You trust whoever made the snapshot to get that right, which is a ${link('https://docs.btcpayserver.org/Docker/fastsync/#what-are-the-downsides-of-fast-sync', 'less secure method')}.</p><p>You can check it yourself by comparing with a friend&rsquo;s node. This guide shows how, before your node goes online.</p><p>If you can, use <b>Assume UTXO</b> instead: Bitcoin Core verifies those files against a hash in its source code.</p>`,
    },
    {
      title: 'Get my signing key',
      body: '<p>Compare the fingerprint with the one on ' + link('https://jaonoctus.dev', 'jaonoctus.dev') + '.</p>',
      cmd: 'gpg --keyserver hkps://keyserver.ubuntu.com --recv-keys 7B696A616F731337520B8A19D8F31505B581D617',
    },
    {
      title: 'Check the signature',
      body: '<p>Run this in the folder you downloaded. It proves the checksum file came from me.</p>',
      cmd: `gpg --verify ${archive}.sha512sum.txt.asc`,
      out: `gpg: assuming signed data in '${archive}.sha512sum.txt'\ngpg: Signature made <timestamp>\ngpg:                using EDDSA key EBBB81751DB809DE50DD58C4AC75C86B6EE74334\ngpg: Good signature from "jaonoctus <jaonoctus@protonmail.com>" [unknown]\ngpg: WARNING: This key is not certified with a trusted signature!\ngpg:          There is no indication that the signature belongs to the owner.\nPrimary key fingerprint: 7B69 6A61 6F73 1337 520B  8A19 D8F3 1505 B581 D617\n     Subkey fingerprint: EBBB 8175 1DB8 09DE 50DD  58C4 AC75 C86B 6EE7 4334`,
      after: '<p>Look for <b>Good signature</b> and the same fingerprints. The warning is normal: it means you have not marked my key as trusted.</p>',
    },
    {
      title: 'Check the archive',
      body: '<p>This proves the download is complete and unchanged.</p>',
      cmd: `sha512sum --check --ignore-missing ${archive}.sha512sum.txt`,
      out: `${archive}: OK`,
    },
    {
      title: 'Unpack it into an empty folder',
      body: '<p>The archive has its own <code>bitcoin.conf</code>. Unpacking over an existing datadir would replace yours, so use a new folder.</p>',
      cmd: `mkdir ~/bitcoin-${s.network} && tar --zstd -xf ${archive} -C ~/bitcoin-${s.network}`,
    },
    {
      title: 'Start your node offline',
      body: `<p>Offline, the node stays at height <b>${s.heightDisplay}</b>, so you can check exactly what you downloaded.</p>`,
      cmd: `bitcoind ${datadir} -networkactive=0`,
      after: `<p>The included <code>bitcoin.conf</code> already matches this snapshot: <b>${s.note}</b>.</p>`,
    },
    {
      title: 'Hash your UTXO set',
      body: '<p>This reads every coin in the snapshot and turns them into one hash, the MuHash. It can take several minutes.</p>',
      cmd: `bitcoin-cli ${datadir} -rpcclienttimeout=0 -named gettxoutsetinfo hash_type=muhash use_index=false`,
      out: `{\n  "height": ${s.height},\n  "bestblock": "${s.blockHash}",\n  ...\n  "muhash": "...${muhashEnd}",\n  ...\n}`,
      after: '<p>Keep <code>use_index=false</code>. Without it, a node with <code>coinstatsindex</code> answers from an index that came with the snapshot, which proves nothing.</p>',
    },
    {
      title: 'Compare with a friend',
      body: `<p>Ask someone you trust, who synced their own node and runs it with <code>-coinstatsindex=1</code>, to run this for the same height:</p>`,
      cmd: `bitcoin-cli${cliFlag[s.network]} gettxoutsetinfo muhash ${s.height}`,
      after: '<p>Compare the whole <b>muhash</b> and <b>bestblock</b>, not just the last digits.</p><p><b>Same values:</b> your UTXO set is the same as theirs.<br><b>Different muhash:</b> do not use this snapshot. Delete the folder and <a href="https://github.com/jaonoctus/bitcoin-snapshots/issues" target="_blank" rel="noopener noreferrer">tell me</a>.</p>',
    },
    {
      title: 'Go online',
      body: '<p>Your node now downloads and fully checks every block after the snapshot.</p>',
      cmd: `bitcoin-cli ${datadir} setnetworkactive true`,
      after: '<p>Done. Please keep seeding the folder.</p>',
    },
  ]
}

function utreexo(s: Snapshot): GuideStep[] {
  return [
    {
      title: 'What it is',
      body: `<p>${link('https://github.com/getfloresta/Floresta', 'Floresta')} and Mandacaru are utreexo nodes: they keep a compact accumulator of the UTXO set instead of the full set.</p><p>A snapshot is that accumulator at one block (height, block hash, leaf count and roots), written as a single <b>UTREEXO1...</b> string of about 1 kB. There is no file to download.</p>`,
    },
    {
      title: 'Check the block date',
      body: `<p>The string is only useful close to the chain tip. This one is from <b>${s.blockDate}</b>, at height <b>${s.heightDisplay}</b>.</p><p>If that looks fine, copy the string or scan its QR code.</p>`,
    },
    {
      title: 'How it was checked',
      body: '<p>Floresta has the roots for block 976,679 hardcoded in its source code. This string is for an earlier block, so its own roots are not in there, but they can be checked against it.</p><p>I started a Floresta node from this string and it validated the following blocks with their utreexo proofs. At height 976,679 it reached exactly the hardcoded accumulator: same block hash, leaf count and roots.</p><p><b>What you are trusting:</b> that I did this check. You can repeat it, or wait until your node validates the chain by itself.</p>',
    },
  ]
}

const torrents: GuideStep[] = [
  {
    title: 'Many small pieces, many people',
    body: '<p>A direct download comes from one server. A torrent splits the file into pieces, and your client gets them from many people at once. It is faster, and it keeps working if one source goes away.</p><p>Click <b>Magnet</b> to open the snapshot in your torrent client.</p>',
  },
  {
    title: 'Why seed?',
    body: '<p>Seeding means sharing the pieces you already have. With no seeders, the file is gone.</p><p>Please leave your client open after the download finishes.</p>',
  },
  {
    title: 'Follow new snapshots',
    body: '<p>Every torrent here is also in an RSS feed. Add this address to the RSS section of your torrent client, and new snapshots show up there on their own:</p><p><a href="/rss.xml" target="_blank">https://bitcoin-snapshots.jaonoctus.dev/rss.xml</a></p><p>The files are large. If you turn on automatic downloads, add a filter first. Each title ends with its type and network, such as <code>[Assume UTXO, mainnet]</code>.</p>',
  },
]

const filetypes: GuideStep[] = [
  {
    title: 'What each file type is',
    body: `<dl><dt>*.dat</dt><dd>${link('https://bitcoinops.org/en/topics/assumeutxo/', 'Assume UTXO')} chainstate snapshot</dd><dt>*.tar.zst</dt><dd>Zstandard-compressed snapshot archive (FastSync)</dd><dt>*.sha512sum.txt</dt><dd>SHA-512 checksums, to check that the download is intact</dd><dt>*.asc</dt><dd>GPG signature, to check who made it</dd></dl>`,
  },
]

export function guideSteps(id: GuideId, s?: Snapshot): GuideStep[] {
  if (id === 'torrents') return torrents
  if (id === 'filetypes' || !s) return filetypes
  return { assumeutxo: assumeUtxo, fastsync: fastSync, utreexo }[id](s)
}
