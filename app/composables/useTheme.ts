export const themes = {
  xp: { label: 'Windows XP', root: 'C:\\Snapshots', separator: '\\', back: '< Back', next: 'Next >', finish: 'Finish', help: 'Help and Support Center' },
  mac: { label: 'Mac OS X', root: 'Macintosh HD ▸ Snapshots', separator: ' ▸ ', back: 'Go Back', next: 'Continue', finish: 'Done', help: 'Help Viewer' },
  linux: { label: 'Linux (GNOME 2)', root: '~/Snapshots', separator: '', back: 'Back', next: 'Forward', finish: 'Close', help: 'Help Browser' },
  claude: { label: 'Claude Code', root: '~/snapshots', separator: '/', back: 'Back', next: 'Next', finish: 'Done', help: 'Help' },
}

export type Theme = keyof typeof themes

/** The closest theme for a visitor's system. Anything unknown gets Windows XP. */
function guessTheme(userAgent = ''): Theme {
  if (/Windows/i.test(userAgent)) return 'xp'
  if (/Mac OS|Macintosh|iPhone|iPad/i.test(userAgent)) return 'mac'
  if (/Linux|Android|CrOS|X11/i.test(userAgent)) return 'linux'
  return 'xp'
}

const known = (value: unknown) => typeof value === 'string' && Object.hasOwn(themes, value) ? value as Theme : null

/**
 * The first visit follows the visitor's system. A theme they pick is kept in a cookie and in the URL.
 * One in the URL wins, so a shared link looks the same for everyone, but it does not replace their saved theme.
 * All are read on the server, so the page already arrives in the right theme.
 */
export function useTheme() {
  const cookie = useCookie<string | undefined>('theme', { maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
  const headers = useRequestHeaders(['user-agent'])
  const route = useRoute()
  const router = useRouter()
  const theme = useState<Theme>('theme', () => known(route.query.theme) ?? known(cookie.value) ?? guessTheme(headers['user-agent']))
  return computed<Theme>({
    get: () => theme.value,
    set: (value) => {
      theme.value = value
      cookie.value = value
      router.replace({ query: { ...route.query, theme: value } })
    },
  })
}
