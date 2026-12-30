<script setup lang="ts">
/** `copy` marks a visual repeat, hidden from screen readers and the tab order. */
defineProps<{ copy?: boolean }>()
</script>

<template>
  <p :aria-hidden="copy || undefined">
    Shout out to
    <a href="https://x.com/rusty_twit" target="_blank" rel="noopener noreferrer" :tabindex="copy ? -1 : undefined">Rusty Russell</a>
    and
    <a href="https://x.com/evankaloudis" target="_blank" rel="noopener noreferrer" :tabindex="copy ? -1 : undefined">Evan Kaloudis</a>
    for donating and keeping this project running in previous years.
    <b>Are you seeding? Thank you too!</b>
  </p>
</template>
