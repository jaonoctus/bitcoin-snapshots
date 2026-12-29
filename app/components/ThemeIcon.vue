<script setup lang="ts">
defineProps<{ name: 'bitcoin' | 'assumeutxo' | 'fastsync' | 'utreexo' | 'folder' | 'shield-ok' | 'shield-warn' | 'help' | 'rss' | 'star' | 'magnet' }>()

const theme = useTheme()
</script>

<template>
  <!-- Bitcoin logo, from Simple Icons: the same in every theme -->
  <svg v-if="name === 'bitcoin'" class="icon" viewBox="0 0 32 32" aria-hidden="true">
    <circle cx="16" cy="16" r="14" fill="#fff" />
    <path transform="translate(1 1) scale(1.25)" d="M23.638 14.904c-1.602 6.43-8.113 10.34-14.542 8.736C2.67 22.05-1.244 15.525.362 9.105 1.962 2.67 8.475-1.243 14.9.358c6.43 1.605 10.342 8.115 8.738 14.548v-.002zm-6.35-4.613c.24-1.59-.974-2.45-2.64-3.03l.54-2.153-1.315-.33-.525 2.107c-.345-.087-.705-.167-1.064-.25l.526-2.127-1.32-.33-.54 2.165c-.285-.067-.565-.132-.84-.2l-1.815-.45-.35 1.407s.975.225.955.236c.535.136.63.486.615.766l-1.477 5.92c-.075.166-.24.406-.614.314.015.02-.96-.24-.96-.24l-.66 1.51 1.71.426.93.242-.54 2.19 1.32.327.54-2.17c.36.1.705.19 1.05.273l-.51 2.154 1.32.33.545-2.19c2.24.427 3.93.257 4.64-1.774.57-1.637-.03-2.58-1.217-3.196.854-.193 1.5-.76 1.68-1.93h.01zm-3.01 4.22c-.404 1.64-3.157.75-4.05.53l.72-2.9c.896.23 3.757.67 3.33 2.37zm.41-4.24c-.37 1.49-2.662.735-3.405.55l.654-2.64c.744.18 3.137.524 2.75 2.084v.006z" fill="#f7931a" />
  </svg>
  <svg v-else-if="theme === 'mac'" class="icon" viewBox="0 0 32 32" aria-hidden="true">
    <!-- Mac OS X: rounded and glossy -->
    <template v-if="name === 'assumeutxo'">
      <path d="M7 2h12l7 7v18q0 3-3 3H7q-3 0-3-3V5q0-3 3-3z" fill="#fff" stroke="#8a93a0" />
      <path d="M19 2v5q0 2 2 2h5z" fill="#dfe5ec" stroke="#8a93a0" />
      <path d="M8 10h8M8 14h12M8 18h5" stroke="#b7c0cb" stroke-width="1.500" />
      <circle cx="21.500" cy="22.500" r="8" fill="#3fae2a" stroke="#1f6a12" />
      <ellipse cx="21.500" cy="18.500" rx="5.500" ry="3" fill="#fff" opacity=".55" />
      <path d="M17.500 23l3 3 5.500-6.500" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" />
    </template>
    <template v-else-if="name === 'fastsync'">
      <path d="M7 2h12l7 7v18q0 3-3 3H7q-3 0-3-3V5q0-3 3-3z" fill="#fff" stroke="#8a93a0" />
      <path d="M19 2v5q0 2 2 2h5z" fill="#dfe5ec" stroke="#8a93a0" />
      <path d="M13 3h3M10 6h3M13 9h3M10 12h3M13 15h3" stroke="#6b7684" stroke-width="2" />
      <rect x="9" y="17" width="8" height="10" rx="3" fill="#6aa9ea" stroke="#2b5f97" />
      <ellipse cx="13" cy="19.500" rx="3" ry="1.500" fill="#fff" opacity=".7" />
      <rect x="11.500" y="22" width="3" height="3" rx="1" fill="#fff" />
    </template>
    <template v-else-if="name === 'utreexo'">
      <path d="M16 9L9 18 5 26M9 18l4 8M16 9l7 9-4 8M23 18l4 8" fill="none" stroke="#7d8896" stroke-width="2" />
      <g stroke="#1f4f94">
        <circle cx="16" cy="7" r="5" fill="#3f87e0" /><circle cx="9" cy="17" r="4" fill="#6fb0f2" /><circle cx="23" cy="17" r="4" fill="#6fb0f2" />
        <circle cx="5" cy="26" r="3.500" fill="#b9dcff" /><circle cx="13" cy="26" r="3.500" fill="#b9dcff" /><circle cx="19" cy="26" r="3.500" fill="#b9dcff" /><circle cx="27" cy="26" r="3.500" fill="#b9dcff" />
      </g>
      <g fill="#fff" opacity=".7"><ellipse cx="16" cy="4.500" rx="3" ry="1.500" /><ellipse cx="9" cy="15" rx="2.300" ry="1.200" /><ellipse cx="23" cy="15" rx="2.300" ry="1.200" /></g>
    </template>
    <template v-else-if="name === 'folder'">
      <path d="M2 9q0-3 3-3h7l3 3h12q3 0 3 3v13q0 3-3 3H5q-3 0-3-3z" fill="#5d9ad6" stroke="#2d5f94" />
      <path d="M2 14h28v11q0 3-3 3H5q-3 0-3-3z" fill="#97c9f5" stroke="#2d5f94" />
      <path d="M3 15h26v4q-13 3-26 0z" fill="#fff" opacity=".5" />
    </template>
    <template v-else-if="name === 'rss'">
      <rect x="3" y="3" width="26" height="26" rx="6" fill="#f58220" stroke="#a84e08" />
      <path d="M8 15a9 9 0 0 1 9 9M8 8a16 16 0 0 1 16 16" fill="none" stroke="#fff" stroke-width="3.5" />
      <circle cx="10" cy="22" r="2.500" fill="#fff" />
      <path d="M4 9q0-5 5-5h14q5 0 5 5v5q-12 4-24 0z" fill="#fff" opacity=".35" />
    </template>
    <template v-else-if="name === 'help'">
      <circle cx="16" cy="16" r="13.500" fill="#e9edf2" stroke="#7d7d7d" />
      <ellipse cx="16" cy="9" rx="9.500" ry="5.500" fill="#fff" />
      <path d="M11.500 12.500c0-6 9-6 9-.5 0 3.500-4.500 3.500-4.500 7" fill="none" stroke="#33506f" stroke-width="3" stroke-linecap="round" />
      <circle cx="16" cy="24" r="1.900" fill="#33506f" />
    </template>
    <template v-else-if="name === 'shield-ok'">
      <circle cx="16" cy="16" r="13" fill="#3fae2a" stroke="#1f6a12" stroke-width="2" />
      <ellipse cx="16" cy="9.500" rx="9" ry="5" fill="#fff" opacity=".5" />
      <path d="M9.500 17l5 5 8.500-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" />
    </template>
    <template v-else-if="name === 'shield-warn'">
      <path d="M13.500 4q2.500-4 5 0l11 20q2 5-3 5h-21q-5 0-3-5z" fill="#ffd02e" stroke="#a87800" stroke-width="2" />
      <path d="M14 10h4l-1 9h-2zM14 21.500h4v3.500h-4z" fill="#000" />
    </template>
    <template v-else-if="name === 'star'">
      <path d="M16 2l4.300 9 9.700 1.200-7.200 6.800 1.900 9.800L16 24l-8.700 4.800 1.900-9.800L2 12.200 11.700 11z" fill="#6b7a4a" stroke="#3f4a28" stroke-linejoin="round" />
    </template>
    <template v-else-if="name === 'magnet'">
      <path d="M4 16a12 12 0 0 1 24 0v12h-7V16a5 5 0 0 0-10 0v12H4z" fill="#e23b30" stroke="#8a1f18" stroke-width="1.500" />
      <path d="M4 22h7v6H4zM21 22h7v6h-7z" fill="#f4f6f8" stroke="#6b7684" stroke-width="1.500" />
      <path d="M7 15a9 8 0 0 1 9-8" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".75" />
    </template>
  </svg>
  <svg v-else-if="theme === 'linux'" class="icon" viewBox="0 0 32 32" aria-hidden="true">
    <!-- GNOME 2: soft outlines, everyday objects -->
    <template v-if="name === 'assumeutxo'">
      <path d="M5 3h22v26H5z" fill="#fdfcfa" stroke="#555753" stroke-width="1.500" />
      <path d="M9 8h14M9 12h14M9 16h9M9 20h6" stroke="#babdb6" stroke-width="1.500" />
      <path d="M13 22l5 6L30 14" fill="none" stroke="#2f5f08" stroke-width="6" stroke-linejoin="round" />
      <path d="M13 22l5 6L30 14" fill="none" stroke="#7fc832" stroke-width="3.500" stroke-linejoin="round" />
    </template>
    <template v-else-if="name === 'fastsync'">
      <path d="M3 10l13 5v15L3 24z" fill="#c99a5b" stroke="#6d4a22" stroke-linejoin="round" />
      <path d="M29 10l-13 5v15l13-6z" fill="#e0b87c" stroke="#6d4a22" stroke-linejoin="round" />
      <path d="M3 10l13-7 13 7-13 5z" fill="#f2d7a8" stroke="#6d4a22" stroke-linejoin="round" />
      <path d="M8 7l13 6v6l3-1.500v-6L11.500 5.500z" fill="#fbf1dc" stroke="#a5824f" stroke-width=".7" />
    </template>
    <template v-else-if="name === 'utreexo'">
      <path d="M16 8v6M8 20v-6h16v6M4.500 26v-4h7v4M20.500 26v-4h7v4" fill="none" stroke="#555753" stroke-width="2" />
      <g stroke="#204a87">
        <rect x="11.500" y="2" width="9" height="7" rx="2" fill="#3465a4" /><rect x="4.500" y="14.500" width="7" height="6" rx="2" fill="#729fcf" /><rect x="20.500" y="14.500" width="7" height="6" rx="2" fill="#729fcf" />
        <rect x="1.500" y="25" width="6" height="5" rx="1.500" fill="#cfe0f3" /><rect x="8.500" y="25" width="6" height="5" rx="1.500" fill="#cfe0f3" /><rect x="17.500" y="25" width="6" height="5" rx="1.500" fill="#cfe0f3" /><rect x="24.500" y="25" width="6" height="5" rx="1.500" fill="#cfe0f3" />
      </g>
    </template>
    <template v-else-if="name === 'folder'">
      <path d="M4 27V6h9l2 3h12v18z" fill="#8f917f" stroke="#62645a" stroke-width="1.500" stroke-linejoin="round" />
      <path d="M4 12h24v15H4z" fill="#c9cbb9" stroke="#62645a" stroke-width="1.500" stroke-linejoin="round" />
      <path d="M5.500 13.500h21" stroke="#eceee0" stroke-width="1.500" />
    </template>
    <template v-else-if="name === 'rss'">
      <rect x="3" y="3" width="26" height="26" rx="3" fill="#f57900" stroke="#8f3e00" stroke-width="1.500" />
      <rect x="4.500" y="4.500" width="23" height="23" rx="2" fill="none" stroke="#fcaf3e" />
      <path d="M8 15a9 9 0 0 1 9 9M8 8a16 16 0 0 1 16 16" fill="none" stroke="#fff" stroke-width="3.5" />
      <circle cx="10" cy="22" r="2.500" fill="#fff" />
    </template>
    <template v-else-if="name === 'help'">
      <circle cx="16" cy="16" r="10" fill="none" stroke="#7a1010" stroke-width="9.500" />
      <circle cx="16" cy="16" r="10" fill="none" stroke="#fdfcfa" stroke-width="7.500" />
      <circle cx="16" cy="16" r="10" fill="none" stroke="#d92b2b" stroke-width="7.500" stroke-dasharray="7.854" stroke-dashoffset="3.927" />
    </template>
    <template v-else-if="name === 'shield-ok'">
      <path d="M4 17l8 9L28 6" fill="none" stroke="#2f5f08" stroke-width="9" stroke-linejoin="round" />
      <path d="M4 17l8 9L28 6" fill="none" stroke="#7fc832" stroke-width="5" stroke-linejoin="round" />
    </template>
    <template v-else-if="name === 'shield-warn'">
      <path d="M16 3l14 26H2z" fill="#fce94f" stroke="#b08a00" stroke-width="2.500" stroke-linejoin="round" />
      <path d="M14 11h4l-1 9h-2zM14 22h4v4h-4z" fill="#2e2a20" />
    </template>
    <template v-else-if="name === 'star'">
      <path d="M16 2l4.300 9 9.700 1.200-7.200 6.800 1.900 9.800L16 24l-8.700 4.800 1.900-9.800L2 12.200 11.700 11z" fill="#fce94f" stroke="#c4a000" stroke-width="2" stroke-linejoin="round" />
    </template>
    <template v-else-if="name === 'magnet'">
      <path d="M4 16a12 12 0 0 1 24 0v12h-7V16a5 5 0 0 0-10 0v12H4z" fill="#cc3b2b" stroke="#5e130b" stroke-width="2.500" stroke-linejoin="round" />
      <path d="M4 22h7v6H4zM21 22h7v6h-7z" fill="#eeeeec" stroke="#555753" stroke-width="2" />
    </template>
  </svg>
  <svg v-else class="icon" viewBox="0 0 32 32" aria-hidden="true">
    <!-- computer with a disk: everything -->

    <!-- document with a green shield: verified by the node -->
    <template v-if="name === 'assumeutxo'">
      <path d="M5 2h14l6 6v22H5z" fill="#fff" stroke="#5a6d8f" />
      <path d="M19 2v6h6z" fill="#cfdcf3" stroke="#5a6d8f" />
      <path d="M8 9h8M8 12h13M8 15h6" stroke="#8ea4c9" />
      <path d="M21 14c3 2 5 2 8 2 0 8-2 12-8 15-6-3-8-7-8-15 3 0 5 0 8-2z" fill="#3aa51d" stroke="#1d6409" />
      <path d="M17 22l3 3.500 5-6.500" fill="none" stroke="#fff" stroke-width="2.500" />
    </template>

    <!-- zipped folder -->
    <template v-else-if="name === 'fastsync'">
      <path d="M2 7h10l3 3h15v18H2z" fill="#e8b42c" stroke="#8d6508" />
      <path d="M2 13h28v15H2z" fill="#ffdf77" stroke="#8d6508" />
      <path d="M19 10h5v18h-5z" fill="#c9ced8" stroke="#6b7484" />
      <path d="M19 12h2.500M21.500 14H24M19 16h2.500M21.500 18H24" stroke="#4a5261" stroke-width="1.500" />
      <rect x="19.500" y="19" width="4" height="6" rx="1" fill="#f4f6fa" stroke="#4a5261" />
    </template>

    <!-- merkle tree -->
    <template v-else-if="name === 'utreexo'">
      <path d="M16 7v6M8 19v-6h16v6M4 27v-4h8v4M20 27v-4h8v4M8 23v-4M24 23v-4" fill="none" stroke="#5b3b1c" stroke-width="2" />
      <rect x="12" y="2" width="8" height="7" fill="#2d6cdf" stroke="#163a80" />
      <rect x="5" y="15" width="6" height="6" fill="#6ea6ff" stroke="#163a80" />
      <rect x="21" y="15" width="6" height="6" fill="#6ea6ff" stroke="#163a80" />
      <path d="M2 25h5v5H2zM9.500 25h5v5h-5zM17.500 25h5v5h-5zM25 25h5v5h-5z" fill="#d5e5ff" stroke="#163a80" />
    </template>

    <template v-else-if="name === 'folder'">
      <path d="M2 7h10l3 3h15v18H2z" fill="#e8b42c" stroke="#8d6508" />
      <path d="M2 13h28v15H2z" fill="#ffdf77" stroke="#8d6508" />
    </template>

    <path
      v-else-if="name === 'star'"
      d="M16 2l4.300 9 9.700 1.200-7.200 6.800 1.900 9.800L16 24l-8.700 4.800 1.900-9.800L2 12.200 11.700 11z"
      fill="#ffd23c" stroke="#8d6508"
    />

    <template v-else-if="name === 'rss'">
      <rect x="3" y="3" width="26" height="26" rx="2" fill="#f07818" stroke="#8a3c00" />
      <path d="M4.500 27V4.500H27" fill="none" stroke="#ffc078" />
      <path d="M8 15a9 9 0 0 1 9 9M8 8a16 16 0 0 1 16 16" fill="none" stroke="#fff" stroke-width="3.5" />
      <circle cx="10" cy="22" r="2.500" fill="#fff" />
    </template>
    <template v-else-if="name === 'help'">
      <circle cx="16" cy="16" r="13" fill="#2d6cdf" stroke="#163a80" />
      <path d="M11.500 12.500c0-6 9-6 9-.5 0 3.500-4.500 3.500-4.500 7" fill="none" stroke="#fff" stroke-width="3" />
      <rect x="14.500" y="21.500" width="3" height="3" fill="#fff" />
    </template>

    <template v-else>
      <path
        d="M16 2c4 3 8 4 12 4 0 12-3 19-12 24C7 25 4 18 4 6c4 0 8-1 12-4z"
        :fill="name === 'shield-ok' ? '#3aa51d' : '#ffd23c'"
        :stroke="name === 'shield-ok' ? '#1d6409' : '#8d6508'"
        stroke-width="2"
      />
      <path v-if="name === 'shield-ok'" d="M10 15l5 5 8-10" fill="none" stroke="#fff" stroke-width="4" />
      <path v-else d="M14 8h4l-1 10h-2zM14 20.500h4v4h-4z" fill="#000" />
    </template>
  </svg>
</template>
