import { parseLetter } from './letterSchema.js'
import { REPO_URL } from '../blogs/blogsData.js' // use the real path of your blogs data file; don't redefine the repo URL

export const SUBMIT_LETTER_URL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=team@shebuildschennai.in&su=Letter%20Submission%20-%20SheBuilds%20Chennai&body=Hello%20SheBuilds%20Team,%0A%0AI%20would%20like%20to%20contribute%20a%20letter.%0A%0AName:%20%0ARole:%20%0ALetter:%20%0A%0ABest%20regards,%0A'

export const GUIDE_URL = REPO_URL ? `${REPO_URL}/blob/main/CONTRIBUTING.md#writing-a-letter` : null

const files = import.meta.glob(['/src/content/letters/*.md', '!/src/content/letters/_*.md'], {
  query: '?raw',
  import: 'default',
  eager: true,
})

const devWarn = (msg) => {
  if (import.meta.env.DEV) console.warn(`[letters] ${msg}`)
}

function loadLetters() {
  const letters = []
  for (const [path, raw] of Object.entries(files)) {
    const { letter, errors } = parseLetter(path.split('/').pop(), raw)
    errors.forEach((msg) => devWarn(`skipped: ${msg}`))
    if (!letter) continue
    if (import.meta.env.PROD && letter.placeholder) continue // samples never go live
    letters.push(letter)
  }
  return letters.sort((a, b) => a.id.localeCompare(b.id))
}

export const LETTERS = loadLetters()