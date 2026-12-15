// Letter format: parsing and validation for src/content/letters/*.md.
// Pure JS with no Vite, React or DOM imports, so the site (letters.js) and any
// Node check script can use the exact same rules. Format guide: CONTRIBUTING.md.

export const MAX_NAME = 60
export const MAX_ROLE = 80
export const MAX_ORG = 60
export const MIN_WORDS = 40
export const MAX_WORDS = 250

const REQUIRED_KEYS = ['name', 'role']
const OPTIONAL_KEYS = ['org', 'authorLink', 'placeholder']
const ALLOWED_KEYS = new Set([...REQUIRED_KEYS, ...OPTIONAL_KEYS])

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

const unquote = (value) => {
  const v = value.trim()
  if (v.length >= 2 && (v[0] === '"' || v[0] === "'") && v[v.length - 1] === v[0]) return v.slice(1, -1).trim()
  return v
}

const countWords = (text) => (text.match(/\S+/g) || []).length

/**
 * Parses one letter file.
 * fileName: e.g. "meera-founder.md"; raw: the file's text.
 * Returns { letter, errors, warnings }; letter is null when there are errors.
 */
export function parseLetter(fileName, raw) {
  const errors = []
  const warnings = []
  const fail = (msg) => errors.push(`${fileName}: ${msg}`)
  const warn = (msg) => warnings.push(`${fileName}: ${msg}`)
  const done = (letter) => ({ letter: errors.length ? null : letter, errors, warnings })

  // ---- File name -> id ----
  const id = fileName.endsWith('.md') ? fileName.slice(0, -3) : ''
  if (!fileName.endsWith('.md')) fail('file name must end in ".md"')
  else if (id.startsWith('_')) fail('file names starting with "_" are ignored by the site; rename the file')
  else if (!SLUG_RE.test(id)) fail(`file name "${id}" must use only lowercase letters, numbers and single hyphens (e.g. "priya-backend-dev.md")`)

  // ---- Frontmatter ----
  const text = String(raw ?? '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  const lines = text.split('\n')
  if (lines[0]?.trim() !== '---') {
    fail('must start with a "---" line, followed by the fields (name, role, ...) and another "---" line')
    return done(null)
  }
  const end = lines.findIndex((line, i) => i > 0 && line.trim() === '---')
  if (end === -1) {
    fail('the fields block is never closed; add a "---" line after the last field')
    return done(null)
  }

  const fields = {}
  lines.slice(1, end).forEach((rawLine, i) => {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) return
    const m = /^([A-Za-z][A-Za-z0-9]*)\s*:(.*)$/.exec(line)
    if (!m) {
      fail(`line ${i + 2} "${line}" is not "key: value"`)
      return
    }
    const [, key, value] = m
    if (!ALLOWED_KEYS.has(key)) {
      fail(`unknown field "${key}" (allowed: ${[...ALLOWED_KEYS].join(', ')}); check the spelling`)
      return
    }
    if (key in fields) {
      fail(`field "${key}" appears more than once`)
      return
    }
    fields[key] = unquote(value)
  })

  for (const key of REQUIRED_KEYS) {
    if (!fields[key]) fail(`"${key}" is required`)
  }

  const maxLength = (key, max) => {
    if (fields[key] && fields[key].length > max) fail(`"${key}" is ${fields[key].length} characters; the limit is ${max}`)
  }
  maxLength('name', MAX_NAME)
  maxLength('role', MAX_ROLE)
  maxLength('org', MAX_ORG)

  if (fields.authorLink) {
    let ok = false
    try {
      ok = new URL(fields.authorLink).protocol === 'https:'
    } catch {
      ok = false
    }
    if (!ok) fail(`authorLink "${fields.authorLink}" must be a full https:// link`)
  }

  const flag = (key) => {
    if (fields[key] === undefined) return false
    if (fields[key] !== 'true' && fields[key] !== 'false') fail(`"${key}" must be true or false`)
    return fields[key] === 'true'
  }
  const placeholder = flag('placeholder')

  // ---- Body: plain paragraphs only ----
  const body = lines.slice(end + 1).join('\n').trim()
  const wordCount = countWords(body)
  if (wordCount < MIN_WORDS) fail(`the letter has ${wordCount} words; the minimum is ${MIN_WORDS}`)
  if (wordCount > MAX_WORDS) fail(`the letter has ${wordCount} words; the maximum is ${MAX_WORDS}`)
  if (/^\s*(#|-\s|```)/m.test(body)) warn('headings, lists and code blocks are not supported in letters; use plain paragraphs')

  const paragraphs = body
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean)

  return done({
    id,
    name: fields.name,
    role: fields.role,
    org: fields.org || '',
    authorLink: fields.authorLink || null,
    placeholder,
    wordCount,
    paragraphs,
  })
}