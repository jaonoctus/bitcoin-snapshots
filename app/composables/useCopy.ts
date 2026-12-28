/** Copy text and remember which key was copied, for a short "Copied!" label. */
export function useCopy() {
  const copied = ref<string | null>(null)
  let timer: ReturnType<typeof setTimeout> | undefined

  async function copy(key: string, text: string) {
    await navigator.clipboard.writeText(text)
    copied.value = key
    clearTimeout(timer)
    timer = setTimeout(() => { copied.value = null }, 1500)
  }

  onBeforeUnmount(() => clearTimeout(timer))
  return { copied, copy }
}
