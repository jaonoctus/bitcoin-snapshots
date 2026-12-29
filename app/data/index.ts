export type Network = 'mainnet' | 'testnet4' | 'testnet3' | 'signet'

export interface SnapshotEntry {
  file: string
  /** Day the torrent was published here (YYYY-MM-DD). Dates the RSS item. */
  added: string
  since: { label: string; url: string }
  height: number
  heightDisplay: string
  blockUrl: string
  bestBlock: [string, string]
  hashSerialized: string
  /** Bytes. Left out when the file server does not report it. */
  size?: number
  chainTxs: string
  /** Left out when not confirmed. */
  supply?: string
  magnet: string
  url: string
}

export interface FastSyncEntry {
  file: string
  /** Day the torrent was published here (YYYY-MM-DD). Dates the RSS item. */
  added: string
  note: string
  height: number
  heightDisplay: string
  blockUrl: string
  bestBlock: [string, string]
  muhash: [string, string]
  size: number
  txouts: string
  supply: string
  magnet: string
  url: string
}

export interface UtreexoEntry {
  name: string
  note: string
  height: number
  heightDisplay: string
  blockUrl: string
  bestBlock: [string, string]
  blockDate: string
  leaves: string
  roots: number
  snapshot: string
}

export interface NetworkGroup<T> {
  network: Network
  entries: T[]
}

export const assumeUtxoGroups: NetworkGroup<SnapshotEntry>[] = [
  {
    network: 'mainnet',
    entries: [
      {
        file: 'utxo-965000.dat',
        added: '2026-12-28',
        size: 9468312119,
        since: { label: 'v32.0', url: 'https://github.com/bitcoin/bitcoin/blob/465dde277447e2f11e01bea09d2a094d7fb6ef45/src/kernel/chainparams.cpp#L214-L219' },
        height: 965000, heightDisplay: '965,000',
        blockUrl: 'https://mempool.space/block/00000000000000000001595977e6000ce56129f5c9b4073e31ccc30b90b97da9',
        bestBlock: ['31CC C30B', '90B9 7DA9'],
        hashSerialized: '4a8d794337118c0c615b574f817c7306c687584a537184b8d233df42bf477ec2',
        chainTxs: '1,429,611,231', supply: '20.07M',
        magnet: 'magnet:?xt=urn:btih:76ca97733f8881cfbbe2b55b3f1adfeac7d8a911&dn=utxo-965000.dat&xl=9468312119&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce',
        url: 'https://files-vps02.jaonoctus.dev/utxo-965000.dat',
      },
      {
        file: 'utxo-935000.dat',
        added: '2026-03-19',
        size: 9387990306,
        since: { label: 'v31.0', url: 'https://github.com/bitcoin/bitcoin/blob/d3737769caac16570f3456fb437106a562fc8eef/src/kernel/chainparams.cpp#L185-L190' },
        height: 935000, heightDisplay: '935,000',
        blockUrl: 'https://mempool.space/block/0000000000000000000147034958af1652b2b91bba607beacc5e72a56f0fb5ee',
        bestBlock: ['CC5E 72A5', '6F0F B5EE'],
        hashSerialized: 'e4b90ef9eae834f56c4b64d2d50143cee10ad87994c614d7d04125e2a6025050',
        chainTxs: '1,305,397,408', supply: '19.98M',
        magnet: 'magnet:?xt=urn:btih:3492d082655d173d3459f7a5e454f3dd4ed0101b&dn=utxo-935000.dat&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce',
        url: 'https://files-vps02.jaonoctus.dev/utxo-935000.dat',
      },
      {
        file: 'utxo-910000.dat',
        added: '2025-10-29',
        size: 9637809744,
        since: { label: 'v30.0', url: 'https://github.com/bitcoin/bitcoin/blob/d0f6d9953a15d7c7111d46dcb76ab2bb18e5dee3/src/kernel/chainparams.cpp#L184-L189' },
        height: 910000, heightDisplay: '910,000',
        blockUrl: 'https://mempool.space/block/0000000000000000000108970acb9522ffd516eae17acddcb1bd16469194a821',
        bestBlock: ['B1BD 1646', '9194 A821'],
        hashSerialized: '4daf8a17b4902498c5787966a2b51c613acdab5df5db73f196fa59a4da2f1568',
        chainTxs: '1,226,586,151', supply: '19.90M',
        magnet: 'magnet:?xt=urn:btih:7019437a2b1530624b100c0795cfc5f90b8322ca&dn=utxo-910000.dat&tr=udp%3A%2F%2Ftracker.openbittorrent.com%3A80&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce&tr=udp%3A%2F%2Ftracker.coppersurfer.tk%3A6969%2Fannounce&tr=udp%3A%2F%2Ftracker.leechers-paradise.org%3A6969%2Fannounce&tr=udp%3A%2F%2Fexplodie.org%3A6969%2Fannounce&tr=udp%3A%2F%2Ftracker.torrent.eu.org%3A451%2Fannounce&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969',
        url: 'https://files-vps02.jaonoctus.dev/utxo-910000.dat',
      },
      {
        file: 'utxo-880000.dat',
        added: '2025-07-03',
        size: 10449923529,
        since: { label: 'v29.0', url: 'https://github.com/bitcoin/bitcoin/blob/d360a6ef565f7f387c01075c36f567d5bb362ebf/src/kernel/chainparams.cpp#L195-L200' },
        height: 880000, heightDisplay: '880,000',
        blockUrl: 'https://mempool.space/block/000000000000000000010b17283c3c400507969a9c2afd1dcf2082ec5cca2880',
        bestBlock: ['CF20 82EC', '5CCA 2880'],
        hashSerialized: 'dbd190983eaf433ef7c15f78a278ae42c00ef52e0fd2a54953782175fbadcea9',
        chainTxs: '1,145,604,538', supply: '19.81M',
        magnet: 'magnet:?xt=urn:btih:559bd78170502971e15e97d7572e4c824f033492&dn=utxo-880000.dat&tr=udp%3A%2F%2Ftracker.openbittorrent.com%3A80&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce&tr=udp%3A%2F%2Ftracker.coppersurfer.tk%3A6969%2Fannounce&tr=udp%3A%2F%2Ftracker.leechers-paradise.org%3A6969%2Fannounce&tr=udp%3A%2F%2Fexplodie.org%3A6969%2Fannounce&tr=udp%3A%2F%2Ftracker.torrent.eu.org%3A451%2Fannounce&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969',
        url: 'https://files-vps02.jaonoctus.dev/utxo-880000.dat',
      },
      {
        file: 'utxo-840000.dat',
        added: '2025-07-01',
        size: 9772098907,
        since: { label: 'v28.0', url: 'https://github.com/bitcoin/bitcoin/blob/e44d72b6480acb356f0a4793a76a5e2bc4e4118d/src/kernel/chainparams.cpp#L187-L192' },
        height: 840000, heightDisplay: '840,000',
        blockUrl: 'https://mempool.space/block/0000000000000000000320283a032748cef8227873ff4872689bf23f1cda83a5',
        bestBlock: ['689B F23F', '1CDA 83A5'],
        hashSerialized: 'a2a5521b1b5ab65f67818e5e8eccabb7171a517f9e2382208f77687310768f96',
        chainTxs: '991,032,194', supply: '19.68M',
        magnet: 'magnet:?xt=urn:btih:596c26cc709e213fdfec997183ff67067241440c&dn=utxo-840000.dat&xl=9772098907&tr=udp%3A%2F%2Ftracker.openbittorrent.com%3A80&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce&tr=udp%3A%2F%2Ftracker.coppersurfer.tk%3A6969%2Fannounce&tr=udp%3A%2F%2Ftracker.leechers-paradise.org%3A6969%2Fannounce&tr=udp%3A%2F%2Fexplodie.org%3A6969%2Fannounce&tr=udp%3A%2F%2Ftracker.torrent.eu.org%3A451%2Fannounce&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969',
        url: 'https://files-vps02.jaonoctus.dev/utxo-840000.dat',
      },
    ],
  },
  {
    network: 'testnet4',
    entries: [
      {
        file: 'utxo-testnet4-150000.dat',
        added: '2026-12-28',
        size: 869730622,
        since: { label: 'v32.0', url: 'https://github.com/bitcoin/bitcoin/blob/465dde277447e2f11e01bea09d2a094d7fb6ef45/src/kernel/chainparams.cpp#L435-L440' },
        height: 150000, heightDisplay: '150,000',
        blockUrl: 'https://mempool.space/testnet4/block/0000000000d9877342754dea8ec1eb24631517d38e3443c370465ee53a8b7434',
        bestBlock: ['7046 5EE5', '3A8B 7434'],
        hashSerialized: 'ca068cae50679d7c947454bbe4f0e6aeec1fbe2c6c2735a08bb988623649f950',
        chainTxs: '14,810,011',
        magnet: 'magnet:?xt=urn:btih:9c772a052840afb227a722715cfb547f0b1606af&dn=utxo-testnet4-150000.dat&xl=869730622&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce',
        url: 'https://files-vps02.jaonoctus.dev/utxo-testnet4-150000.dat',
      },
      {
        file: 'utxo-testnet4-120000.dat',
        added: '2026-03-19',
        size: 850142614,
        since: { label: 'v31.0', url: 'https://github.com/bitcoin/bitcoin/blob/d3737769caac16570f3456fb437106a562fc8eef/src/kernel/chainparams.cpp#L407-L412' },
        height: 120000, heightDisplay: '120,000',
        blockUrl: 'https://mempool.space/testnet4/block/000000000bd2317e51b3c5794981c35ba894ce27d3e772d5c39ecd9cbce01dc8',
        bestBlock: ['C39E CD9C', 'BCE0 1DC8'],
        hashSerialized: '10b05d05ad468d0971162e1b222a4aa66caca89da2bb2a93f8f37fb29c4794b0',
        chainTxs: '14,141,057', supply: '5.99M',
        magnet: 'magnet:?xt=urn:btih:25733a7e451ca435f2901921b805c167f560424d&dn=utxo-testnet4-120000.dat&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce',
        url: 'https://files-vps02.jaonoctus.dev/utxo-testnet4-120000.dat',
      },
      {
        file: 'utxo-testnet4-90000.dat',
        added: '2026-03-08',
        size: 785253704,
        since: { label: 'v30.0', url: 'https://github.com/bitcoin/bitcoin/blob/d0f6d9953a15d7c7111d46dcb76ab2bb18e5dee3/src/kernel/chainparams.cpp#L382-L387' },
        height: 90000, heightDisplay: '90,000',
        blockUrl: 'https://mempool.space/testnet4/block/0000000002ebe8bcda020e0dd6ccfbdfac531d2f6a81457191b99fc2df2dbe3b',
        bestBlock: ['91B9 9FC2', 'DF2D BE3B'],
        hashSerialized: '784fb5e98241de66fdd429f4392155c9e7db5c017148e66e8fdbc95746f8b9b5',
        chainTxs: '11,347,043', supply: '4.49M',
        magnet: 'magnet:?xt=urn:btih:7bc8da992eccff153c342512e15269c45e8ee6c6&dn=utxo-testnet4-90000.dat&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce',
        url: 'https://files-vps02.jaonoctus.dev/utxo-testnet4-90000.dat',
      },
    ],
  },
  {
    network: 'testnet3',
    entries: [
      {
        file: 'utxo-testnet3-5125000.dat',
        added: '2026-12-28',
        size: 13932901311,
        since: { label: 'v32.0', url: 'https://github.com/bitcoin/bitcoin/blob/465dde277447e2f11e01bea09d2a094d7fb6ef45/src/kernel/chainparams.cpp#L322-L327' },
        height: 5125000, heightDisplay: '5,125,000',
        blockUrl: 'https://mempool.space/testnet/block/00000000000009ad1946e21cb4f1a6323ee99c89017b59d5166472672b868133',
        bestBlock: ['1664 7267', '2B86 8133'],
        hashSerialized: 'd05430f34c9b7dd7eb98c0718cdf03782bcce8273847557d68ac2efc1365d4b8',
        chainTxs: '536,708,663', supply: '20.99M',
        magnet: 'magnet:?xt=urn:btih:6b1d4f3dac8d4e9c9fa29def5a72c9d71d65ef45&dn=utxo-testnet3-5125000.dat&xl=13932901311&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce',
        url: 'https://files-vps02.jaonoctus.dev/utxo-testnet3-5125000.dat',
      },
      {
        file: 'utxo-testnet-4840000.dat',
        added: '2026-03-19',
        size: 13877497766,
        since: { label: 'v31.0', url: 'https://github.com/bitcoin/bitcoin/blob/d3737769caac16570f3456fb437106a562fc8eef/src/kernel/chainparams.cpp#L294-L299' },
        height: 4840000, heightDisplay: '4,840,000',
        blockUrl: 'https://mempool.space/testnet/block/00000000000000f4971a7fb37fbdff89315b69a2e1920c467654a382f0d64786',
        bestBlock: ['7654 A382', 'F0D6 4786'],
        hashSerialized: 'ce6bb677bb2ee9789c4a1c9d73e6683c53fc20e8fdbedbdaaf468982a0c8db2a',
        chainTxs: '536,078,574', supply: '20.99M',
        magnet: 'magnet:?xt=urn:btih:dfe62321ec8e9538a47e4f019d34a88510eaa751&dn=utxo-testnet-4840000.dat&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce',
        url: 'https://files-vps02.jaonoctus.dev/utxo-testnet-4840000.dat',
      },
      {
        file: 'utxo-testnet-2500000.dat',
        added: '2026-03-08',
        size: 1245790499,
        since: { label: 'v26.0', url: 'https://github.com/bitcoin/bitcoin/blob/44d8b13c81e5276eb610c99f227a4d090cc532f6/src/kernel/chainparams.cpp#L270-L275' },
        height: 2500000, heightDisplay: '2,500,000',
        blockUrl: 'https://mempool.space/testnet/block/0000000000000093bcb68c03a9a168ae252572d348a2eaeba2cdf9231d73206f',
        bestBlock: ['A2CD F923', '1D73 206F'],
        hashSerialized: 'f841584909f68e47897952345234e37fcd9128cd818f41ee6c3ca68db8071be7',
        chainTxs: '66,484,552', supply: '20.99M',
        magnet: 'magnet:?xt=urn:btih:4063ff1580db4923e6dbc3ac6cab3baf4cf19bc4&dn=utxo-testnet-2500000.dat&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce',
        url: 'https://files-vps02.jaonoctus.dev/utxo-testnet-2500000.dat',
      },
    ],
  },
  {
    network: 'signet',
    entries: [
      {
        file: 'utxo-signet-320000.dat',
        added: '2026-12-28',
        size: 3273449689,
        since: { label: 'v32.0', url: 'https://github.com/bitcoin/bitcoin/blob/465dde277447e2f11e01bea09d2a094d7fb6ef45/src/kernel/chainparams.cpp#L556-L561' },
        height: 320000, heightDisplay: '320,000',
        blockUrl: 'https://mempool.space/signet/block/0000000740ae66b284da84387dcfa14d7b1385b0bad482005ba4e770ea6c4b95',
        bestBlock: ['5BA4 E770', 'EA6C 4B95'],
        hashSerialized: '1aaf72ecb376cc16957fbb8d5d406bfd6e3165510e2fc83879b6d14cd20b4462',
        chainTxs: '32,079,110', supply: '13.24M',
        magnet: 'magnet:?xt=urn:btih:e280e47d188a9eed3ad1beeece96dc22b79f636e&dn=utxo-signet-320000.dat&xl=3273449689&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce',
        url: 'https://files-vps02.jaonoctus.dev/utxo-signet-320000.dat',
      },
      {
        file: 'utxo-signet-290000.dat',
        added: '2026-03-19',
        size: 2681957895,
        since: { label: 'v31.0', url: 'https://github.com/bitcoin/bitcoin/blob/d3737769caac16570f3456fb437106a562fc8eef/src/kernel/chainparams.cpp#L528-L533' },
        height: 290000, heightDisplay: '290,000',
        blockUrl: 'https://mempool.space/signet/block/0000000577f2741bb30cd9d39d6d71b023afbeb9764f6260786a97969d5c9ac0',
        bestBlock: ['786A 9796', '9D5C 9AC0'],
        hashSerialized: '97267e000b4b876800167e71b9123f1529d13b14308abec2888bbd2160d14545',
        chainTxs: '28,547,497', supply: '12.49M',
        magnet: 'magnet:?xt=urn:btih:304c3ee0ac2ce34ba64173b50d1950976544e8a3&dn=utxo-signet-290000.dat&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce',
        url: 'https://files-vps02.jaonoctus.dev/utxo-signet-290000.dat',
      },
      {
        file: 'utxo-signet-160000.dat',
        added: '2026-03-08',
        size: 87828915,
        since: { label: 'v26.0', url: 'https://github.com/bitcoin/bitcoin/blob/44d8b13c81e5276eb610c99f227a4d090cc532f6/src/kernel/chainparams.cpp#L379-L384' },
        height: 160000, heightDisplay: '160,000',
        blockUrl: 'https://mempool.space/signet/block/0000003ca3c99aff040f2563c2ad8f8ec88bd0fd6b8f0895cfaf1ef90353a62c',
        bestBlock: ['CFAF 1EF9', '0353 A62C'],
        hashSerialized: 'fe0a44309b74d6b5883d246cb419c6221bcccf0b308c9b59b7d70783dbdf928a',
        chainTxs: '2,289,496', supply: '7.99M',
        magnet: 'magnet:?xt=urn:btih:ae77ab03cbf8e2cb5971c1971b9bf6ee91d9a72b&dn=utxo-signet-160000.dat&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce',
        url: 'https://files-vps02.jaonoctus.dev/utxo-signet-160000.dat',
      },
    ],
  },
]

export const fastSyncGroups: NetworkGroup<FastSyncEntry>[] = [
  {
    network: 'mainnet',
    entries: [
      {
        file: 'utxo-snapshot-bitcoin-mainnet-981000',
        added: '2026-12-28',
        size: 12030555788,
        note: 'pruned',
        height: 981000, heightDisplay: '981,000',
        blockUrl: 'https://mempool.space/block/00000000000000000000da6603cdb93f3df64a6f64b6ad46f33cbe93bc743d10',
        bestBlock: ['F33C BE93', 'BC74 3D10'],
        muhash: ['7373 A3EF', '75BD 19A6'],
        txouts: '161.01M', supply: '20.13M',
        magnet: 'magnet:?xt=urn:btih:6333e426beb790abb4c6af3fcd25b1f31d95002e&dn=utxo-snapshot-bitcoin-mainnet-981000&xl=12030555788&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969',
        url: 'https://files-vps02.jaonoctus.dev/utxo-snapshot-bitcoin-mainnet-981000/',
      },
    ],
  },
  {
    network: 'testnet4',
    entries: [
      {
        file: 'utxo-snapshot-bitcoin-testnet4-168000',
        added: '2026-12-28',
        size: 10654910818,
        note: 'full, txindex, coinstatsindex, blockfilterindex',
        height: 168000, heightDisplay: '168,000',
        blockUrl: 'https://mempool.space/testnet4/block/0000000004aaef8fee0813f6452703347a3f3b25d2ec4ae85c4e619f211b0439',
        bestBlock: ['5C4E 619F', '211B 0439'],
        muhash: ['95CF E7B8', '5CFF B739'],
        txouts: '14.34M', supply: '7.45M',
        magnet: 'magnet:?xt=urn:btih:c1a1438d174a3182a17a38244bbbb6cc2b371112&dn=utxo-snapshot-bitcoin-testnet4-168000&xl=10654910818&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969',
        url: 'https://files-vps02.jaonoctus.dev/utxo-snapshot-bitcoin-testnet4-168000/',
      },
    ],
  },
  {
    network: 'testnet3',
    entries: [
      {
        file: 'utxo-snapshot-bitcoin-testnet3-5418000',
        added: '2026-12-28',
        size: 10367803790,
        note: 'pruned',
        height: 5418000, heightDisplay: '5,418,000',
        blockUrl: 'https://mempool.space/testnet/block/0000000000000d089be235a75340b21dbce59f1140459c16a07ad67f80cd33e1',
        bestBlock: ['A07A D67F', '80CD 33E1'],
        muhash: ['C4E1 B7A1', '3957 35A8'],
        txouts: '216.72M', supply: '21.00M',
        magnet: 'magnet:?xt=urn:btih:5a9ddaa5e53a77a24898d42ff6e34e7c39b48818&dn=utxo-snapshot-bitcoin-testnet3-5418000&xl=10367803790&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969',
        url: 'https://files-vps02.jaonoctus.dev/utxo-snapshot-bitcoin-testnet3-5418000/',
      },
    ],
  },
  {
    network: 'signet',
    entries: [
      {
        file: 'utxo-snapshot-bitcoin-signet-336000',
        added: '2026-12-28',
        size: 18775705123,
        note: 'full, txindex, coinstatsindex, blockfilterindex',
        height: 336000, heightDisplay: '336,000',
        blockUrl: 'https://mempool.space/signet/block/000000049e7e4599da37de93d119fe66a3bf28224330a06755916a6532fd6668',
        bestBlock: ['5591 6A65', '32FD 6668'],
        muhash: ['4D4F 814D', '8E01 6FDB'],
        txouts: '81.89M', supply: '13.65M',
        magnet: 'magnet:?xt=urn:btih:9530e6e5a88c8e5b9751f0c8bc33f41f991356b6&dn=utxo-snapshot-bitcoin-signet-336000&xl=18775705123&tr=udp%3A%2F%2Ftracker.opentrackr.org%3A1337%2Fannounce&tr=udp%3A%2F%2Ftracker.bitcoin.sprovoost.nl%3A6969',
        url: 'https://files-vps02.jaonoctus.dev/utxo-snapshot-bitcoin-signet-336000/',
      },
    ],
  },
]

export const utreexoGroups: NetworkGroup<UtreexoEntry>[] = [
  {
    network: 'mainnet',
    entries: [
      {
        name: 'utreexo-mainnet-976590',
        note: 'rolled forward to the assume-utreexo value hardcoded in Floresta (height 976,679)',
        height: 976590, heightDisplay: '976,590',
        blockUrl: 'https://mempool.space/block/00000000000000000001b489afd16813e249cc7a6621baed912153d155fca79d',
        bestBlock: ['9121 53D1', '55FC A79D'],
        blockDate: '2026-11-19',
        leaves: '3,243,101,646', roots: 17,
        snapshot: 'UTREEXO1QYQVAESWQR8V6NWPQQQQQQQQQQQQQQQQQQQQQQD53XHAZ6QNUFYUC7NXYXAWMYFP20G4TL98N5GUK2635ZYLV50839AZEEAWW6877Y750MLN8L6U6KKYGKCH7QMEDAQEGFLL5W77LKPNV6WKJ9897ETDKTJLQYCXVY6QCK44LUYRRZ705THRSESHXHSP5MXVK5QM9FDWYD2EPGDVFZLWAQCC0U6AR8TNMY5ESGY8AFUZXUMUN372TAFA5RVMY4PTDH8XZVC4QKZZREZLREHX8ZVMMPH30KPV6V730NDFTJ8PXNJQ5X6Z00ZQYHAN3KK7KRY62KVMKFJQC5SZ4TYRR09CHF0CWV84J3QQHN9VCGEF44JSVFX6JHNGWT7GX6F96P30V7ZE0UPLDXCAFCLEWHKL9C5FHS47G3KVQUPVAEPX980Z8CA3JQFHZW6V0SPEXJVF56A0TTVTQKDJWTLLDQFW55PQT4U5M60RAE3M5EQ3K049RLNNQVV0RG76NLQY3Y2RQ5NRLXE7CVK7H3XF32LL4T0P55JDTGCW3K472VTY29KU9VC8A8MV3G2Y7RPGNGU88PMHGUFHX93T5WMKNS9WT4JU60ZJYZHP24FL0RK72YV8Z9VJJTDNKP6N7SRZSMW88S0TA7YEAA0GLPR08X6ZV7VC5FQ25E2ZSX9CA68YHJA0Z2SSTGVYGS9F0RW8YA4TKJ2AQPS8HRZEJ8870J7U3HTTS5NFP4VA0RRPKL6GVJ7GVR4G3VHVZ9C057FDPP6URUTX97ZEM0G3DTGH66Z6S0YPX42JTQF3MZJ8WXS55GJK8T42QP0J2T3LDD7D9ZQ207CTDE58AULLHR4Z0UXJZ3JX2C408YPF8KYSZEN5Y4TFGC2JX9S07FHA2Z9FDPE0SWWZ0AM9UZJRJFJY9Q2XHNVUQLZ7X0S8ZZZQ0MHKE0NCGCHCLQGX',
      },
    ],
  },
]
