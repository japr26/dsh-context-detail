// Render the real panel without the running app.
//
//   node dev/render-panel.cjs     (writes dev/panel.html)
//
// The page copies the plugin's real CSS out of client.js and renders the real
// Panel component with a fake React and a fake session log, so the new 2.0
// breakdown can be inspected and measured in any browser. `mockPanel.measure(335)`
// returns the right edge of every column at a given sidebar width.

const fs = require('fs')
const path = require('path')
const vm = require('vm')

const root = path.join(__dirname, '..')
const source = fs.readFileSync(path.join(root, 'client.js'), 'utf8')

// ---------------------------------------------------------------- real CSS
const lines = source.split(/\r?\n/)
let start = -1
for (let index = 0; index < lines.length; index += 1) {
  if (lines[index].includes('const CSS = [')) { start = index; break }
}
let end = -1
for (let index = start + 1; index < lines.length; index += 1) {
  if (lines[index].trim() === ']') { end = index; break }
}
if (start < 0 || end < 0) throw new Error('cannot find the CSS array in client.js')

const rules = []
for (let index = start; index < end; index += 1) {
  const match = /^'((?:[^'\\]|\\.)*)',?$/.exec(lines[index].trim())
  if (!match) continue
  rules.push(match[1].replace(/\\'/g, "'"))
}
const css = rules.join('\n')

// ------------------------------------------------------------- fake React
let hooks = []
let hookIndex = 0
let effects = []
let forcedView = null
let forcedMode = null
let modeListeners = []
let storedMode = null
let storedView = null
const localStorage = {
  getItem(key) {
    if (key === 'dsh-context-detail:mode') return storedMode
    if (key === 'dsh-context-detail:view') return storedView
    return null
  },
  setItem(key, value) {
    if (key === 'dsh-context-detail:mode') storedMode = value
    if (key === 'dsh-context-detail:view') storedView = value
  },
}
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

const React = {
  createElement: (type, props, ...children) => ({
    type,
    props: props || {},
    children: children.flat(Infinity).filter(child => child !== null && child !== undefined && child !== false),
  }),
  useState(initial) {
    const index = hookIndex
    hookIndex += 1
    if (hooks.length <= index) {
      // The panel starts on the bar; a forced view renders the other half of
      // the toggle without a click, so both views can be measured at once.
      const seed = typeof initial === 'function' ? initial() : initial
      hooks[index] = forcedView !== null && seed === 'bar'
        ? forcedView
        : seed
    }
    return [hooks[index], value => {
      hooks[index] = typeof value === 'function' ? value(hooks[index]) : value
    }]
  },
  useEffect(effect) {
    hookIndex += 1
    effects.push(effect)
  },
  useMemo(factory) {
    hookIndex += 1
    return factory()
  },
  useCallback(fn) {
    hookIndex += 1
    return fn
  },
  useRef(initial) {
    const index = hookIndex
    hookIndex += 1
    if (hooks.length <= index) hooks[index] = { current: initial }
    return hooks[index]
  },
  useSyncExternalStore(onSubscribe, getSnapshot) {
    hookIndex += 1
    // The mode store subscribes to redraw the other consumer when one switches
    // the base; the locale and log-scan stores need no fake subscription.
    if (onSubscribe.length === 0) modeListeners.push(onSubscribe)
    const value = getSnapshot()
    if (forcedMode !== null && (value === 'pressure' || value === 'heuristic')) return forcedMode
    return value
  },
}

// --------------------------------------------------------------- fake host
const dicts = {}
const captured = {}
let activeLocale = 'es'
const counters = { renders: 0 }

const sessionLog = {
  records: [
    { type: 'event', event: { seq: 1, type: 'turn/start', time: Date.now() - 600000, data: { turn: 1 } } },
    {
      type: 'event',
      event: {
        seq: 2,
        type: 'request/header',
        time: Date.now() - 590000,
        data: {
          header: {
            config: {},
            tools: [
              { name: 'read', description: 'Read a file', parameters: { type: 'object' } },
              { name: 'pwsh', description: 'Run a command', parameters: { type: 'object' } },
              { name: 'apply_patch', description: 'Patch files', parameters: { type: 'object' } },
              { name: 'mcp__playwright__browser_click', description: 'Click', parameters: { type: 'object' } },
              { name: 'mcp__tavily__tavily_search', description: 'Search', parameters: { type: 'object' } },
              { name: 'mcp__exa__agent_run', description: 'Research', parameters: { type: 'object' }, deferLoading: true },
            ],
          },
        },
      },
    },
    {
      type: 'event',
      event: {
        seq: 3,
        type: 'system/message',
        time: Date.now() - 580000,
        surfaceOp: { op: 'append' },
        data: {
          turn: 1,
          step: 1,
          message: {
            role: 'system',
            id: 's1',
            source: {
              kind: 'system-prompt',
              reset: true,
              sections: [
                { name: 'harness:identity', order: -1000, state: 'active', contentIndex: 0 },
                { name: 'tool:read', order: 1100, state: 'active', contentIndex: 1 },
                { name: 'tool:pwsh', order: 1010, state: 'active', contentIndex: 2 },
                { name: 'mcp-resource-servers', order: 3100, state: 'active', contentIndex: 3 },
                { name: 'mcp:tavily', order: 3100, state: 'active', contentIndex: 4 },
                { name: 'mcp:playwright', order: 3100, state: 'active', contentIndex: 5 },
                { name: 'ui:deliverable-file-references', order: 9000, state: 'active', contentIndex: 6 },
              ],
            },
            content: [
              { type: 'text', text: 'x'.repeat(4200) },
              { type: 'text', text: 'y'.repeat(900) },
              { type: 'text', text: 'z'.repeat(1100) },
              { type: 'text', text: 'r'.repeat(420) },
              { type: 'text', text: 't'.repeat(880) },
              { type: 'text', text: 'p'.repeat(640) },
              { type: 'text', text: 'd'.repeat(310) },
            ],
          },
        },
      },
    },
    {
      type: 'event',
      event: {
        seq: 4,
        type: 'user/message',
        time: Date.now() - 570000,
        surfaceOp: { op: 'append' },
        data: {
          role: 'user',
          id: 'u1',
          content: [{
            type: 'text',
            text: '<system-reminder>This information describes your current session.\n<available_skills>\n- `dsh-doc`: Docs\n- `office`: Office\n- `personalized-pages`: Pages\n</available_skills>\n</system-reminder>',
          }],
        },
      },
    },
    {
      type: 'event',
      event: {
        seq: 5,
        type: 'user/message',
        time: Date.now() - 560000,
        surfaceOp: { op: 'append' },
        data: { role: 'user', id: 'u2', content: [{ type: 'text', text: 'Mejora el plugin de contexto, por favor.' }] },
      },
    },
    {
      type: 'event',
      event: {
        seq: 6,
        type: 'assistant/message',
        time: Date.now() - 550000,
        surfaceOp: { op: 'append' },
        data: {
          turn: 1,
          step: 2,
          message: {
            role: 'assistant',
            content: [
              { type: 'text', text: 'Voy a revisar el desglose actual del panel.' },
              { type: 'reasoning', text: 'El panel solo tiene tres cubos.' },
              { type: 'tool-call', id: 'c1', name: 'read', arguments: '{"file_path":"client.js"}' },
            ],
          },
          usage: { inputTokens: 3100, cacheReadTokens: 198400, cacheWriteTokens: 900, outputTokens: 640 },
        },
      },
    },
    {
      type: 'event',
      event: { seq: 7, type: 'tool/call', time: Date.now() - 549000, data: { callId: 'c1', name: 'read', turn: 1, step: 2 } },
    },
    {
      type: 'event',
      event: {
        seq: 8,
        type: 'tool/result',
        time: Date.now() - 548000,
        surfaceOp: { op: 'append' },
        data: {
          turn: 1,
          step: 2,
          message: {
            role: 'tool',
            toolCallId: 'c1',
            content: [{ type: 'text', text: 'q'.repeat(5200) }],
          },
        },
      },
    },
    {
      type: 'event',
      event: {
        seq: 9,
        type: 'compaction/summary',
        time: Date.now() - 300000,
        data: {
          compactionId: 'k1',
          summary: [{ type: 'text', text: '<compacted-summary>\n' + 'm'.repeat(3200) }],
          shadowedRange: { start: 2, end: 3 },
          shadowedSeqs: [2, 3],
          shadowedTokenCount: 21000,
          usage: { inputTokens: 1200, cacheReadTokens: 0, cacheWriteTokens: 0, outputTokens: 760 },
        },
      },
    },
    {
      type: 'event',
      event: {
        seq: 10,
        type: 'user/message',
        time: Date.now() - 299000,
        surfaceOp: { op: 'append' },
        data: { role: 'user', id: 'u3', content: [{ type: 'text', text: '<compacted-summary>\n' + 'm'.repeat(3200) }] },
      },
    },
    {
      type: 'event',
      event: { seq: 11, type: 'subagent/catalog', time: Date.now() - 200000, data: { childId: 'a1', label: 'Test vision v4.1 flash', mode: 'continuable' } },
    },
    {
      type: 'event',
      event: {
        seq: 12,
        type: 'system/message',
        time: Date.now() - 190000,
        surfaceOp: { op: 'append' },
        data: {
          turn: 2,
          step: 1,
          message: {
            role: 'system',
            id: 's2',
            source: {
              kind: 'system-prompt',
              sections: [
                { name: 'mcp:tavily', order: 3100, state: 'active', contentIndex: 1, noticeIndex: [0] },
                { name: 'tool:read', state: 'retired' },
              ],
            },
            content: [
              { type: 'text', text: 'The following replaces the earlier instructions from MCP server "tavily".' },
              { type: 'text', text: 't'.repeat(760) },
            ],
          },
        },
      },
    },
    {
      type: 'event',
      event: {
        seq: 13,
        type: 'developer/message',
        time: Date.now() - 180000,
        surfaceOp: { op: 'append' },
        data: {
          turn: 2,
          step: 1,
          message: {
            role: 'developer',
            id: 'd1',
            source: { kind: 'tool-registry' },
            content: [{ type: 'tool-addition', toolName: 'apply_patch' }],
          },
        },
      },
    },
  ],
}

const sessionRemote = {
  events: async () => {
    sessionRemote.calls += 1
    return { ok: true, value: { records: sessionLog.records, hasMore: false } }
  },
  calls: 0,
}

const document = {
  head: { appendChild() {} },
  createElement() { return { textContent: '', remove() {} } },
}

const ctx = {
  get(name) {
    if (name === 'remote.session') return sessionRemote
    if (name === 'remote.skills') return null
    return undefined
  },
  remote: {},
  sidebarRight: { openTab() {} },
  sidebarRightTabs: { register() { return () => {} } },
  locale: {
    register(namespace, locale, dict) { dicts[locale] = dict },
    bind() {
      return (key, vars) => {
        const dict = dicts[activeLocale] || dicts.en || {}
        let value = dict[key] !== undefined ? dict[key] : key
        if (vars) for (const [name, replacement] of Object.entries(vars)) value = value.split('{' + name + '}').join(String(replacement))
        return value
      }
    },
    getLocale() { return { active: activeLocale } },
    subscribe() { return () => {} },
    getSnapshot() { return { revision: 1 } },
  },
  slots: {
    register(definition, component) {
      captured[definition && definition.name === 'conversation.input.dock' ? 'strip' : 'panel'] = component
      return () => {}
    },
    inject(name, run) { if (name === 'conversation.input.dock') run() },
  },
  effect(effect) {
    const dispose = effect()
    return typeof dispose === 'function' ? dispose : () => {}
  },
}

// ----------------------------------------------------------- load the module
const sandbox = {
  window: {
    localStorage,
    __ModuleLoader__: { load(definition) { captured.definition = definition } },
  },
  document,
  AbortController,
  setTimeout,
  clearTimeout,
  console: {
    log: (...args) => console.log('[plugin]', ...args),
    warn: (...args) => console.log('[plugin warn]', ...args),
    error: (...args) => console.log('[plugin error]', ...args),
  },
}
vm.createContext(sandbox)
vm.runInContext(source, sandbox, { filename: 'client.js' })
const plugin = captured.definition.factory(name => {
  if (name === 'react') return React
  throw new Error('unexpected require: ' + name)
})
plugin.apply(ctx)

// ------------------------------------------------------------ fake props
// The provider-anchored measurement and the heuristic breakdown are two
// different readings on purpose: 151,2K (29,5 %) against 246,9K (48,2 %), so
// the two modes print visibly different figures and neither can pass for the other.
const pressure = { pressureTokens: 142600, projectedTokens: 151200, contextWindow: 512000 }
const breakdown = { systemTokens: 9200, toolsTokens: 2800, messageTokens: 234900 }
const usageProjection = { uncachedInputTokens: 21000, outputTokens: 8400, cacheReadTokens: 1650000, cacheWriteTokens: 12000 }
const trajectory = {
  requests: [
    { purpose: 'assistant', turn: 1, startSeq: 2, startedAt: Date.now() - 590000, prompt: {}, usage: { inputTokens: 3100, cacheReadTokens: 198400, cacheWriteTokens: 900, outputTokens: 640 } },
    { purpose: 'compaction', turn: 1, startSeq: 9, startedAt: Date.now() - 300000, status: 'done', prompt: {}, usage: { inputTokens: 1200, outputTokens: 760 } },
  ],
  systemPrompts: [],
}

const props = {
  sessionId: 'mock-session',
  useProjection(key) {
    if (key === 'contextPressure') return pressure
    if (key === 'contextBreakdown') return breakdown
    if (key === 'tokenUsage') return usageProjection
    return undefined
  },
  useTrajectory(selector) { return selector(trajectory) },
}

// ------------------------------------------------------------- fake render
// Every mounted mock consumer keeps its own hooks, like a real component
// instance. A render may force the measurement base or the drawing without
// touching the saved preference, so both bases can be drawn side by side.
const instances = new Map()
async function renderComponent(component, key, options = {}) {
  forcedView = options.view || null
  forcedMode = options.mode || null
  if (!instances.has(key)) instances.set(key, { hooks: [], component })
  const instance = instances.get(key)
  hooks = instance.hooks
  let tree = null
  for (let pass = 0; pass < 6; pass += 1) {
    hookIndex = 0
    effects = []
    tree = instance.component(props)
    for (const effect of effects) {
      try { effect() } catch (error) { console.log('[effect error]', error && error.message) }
    }
    await sleep(30)
  }
  forcedView = null
  forcedMode = null
  return tree
}

const escapeHtml = value => String(value)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function styleOf(style) {
  if (!style || typeof style !== 'object') return ''
  return Object.entries(style).map(([key, value]) => key.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase()) + ':' + value).join(';')
}

function serialize(node) {
  if (node === null || node === undefined || node === false) return ''
  if (typeof node === 'string' || typeof node === 'number') return escapeHtml(node)
  if (Array.isArray(node)) return node.map(serialize).join('')
  if (typeof node.type !== 'string') return ''
  const props = node.props || {}
  const attributes = []
  if (props.className) attributes.push('class="' + escapeHtml(props.className) + '"')
  if (props.style) attributes.push('style="' + escapeHtml(styleOf(props.style)) + '"')
  if (props.title) attributes.push('title="' + escapeHtml(props.title) + '"')
  if (props.role) attributes.push('role="' + escapeHtml(props.role) + '"')
  if (props.open === true) attributes.push('open')
  if (props['aria-pressed'] !== undefined) {
    attributes.push('aria-pressed="' + (props['aria-pressed'] ? 'true' : 'false') + '"')
  }
  if (props['aria-label']) attributes.push('aria-label="' + escapeHtml(props['aria-label']) + '"')
  // The SVG nodes keep their geometry, otherwise the mock falls back to the
  // default 300x150 box and the strip measures far wider than it really is.
  for (const key of ['width', 'height', 'viewBox', 'preserveAspectRatio', 'cx', 'cy', 'r', 'd', 'fill', 'stroke', 'strokeWidth', 'strokeLinecap', 'strokeLinejoin', 'vectorEffect']) {
    if (props[key] === undefined || props[key] === null) continue
    const name = key === 'viewBox' || key === 'preserveAspectRatio'
      ? key
      : key.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase())
    attributes.push(name + '="' + escapeHtml(props[key]) + '"')
  }
  return '<' + node.type + (attributes.length ? ' ' + attributes.join(' ') : '') + '>'
    + node.children.map(serialize).join('')
    + '</' + node.type + '>'
}

function walk(node, visit) {
  if (node === null || node === undefined || typeof node !== 'object') return
  if (Array.isArray(node)) { for (const child of node) walk(child, visit); return }
  visit(node)
  for (const child of node.children || []) walk(child, visit)
}

function countClass(tree, className) {
  let total = 0
  walk(tree, node => {
    const value = node.props && node.props.className
    if (typeof value === 'string' && value.split(' ').includes(className)) total += 1
  })
  return total
}

function textOf(node) {
  if (node === null || node === undefined || node === false) return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  // The ⓘ notes are icons, not visible prose: their text is the single letter
  // in the circle, while the explanation lives in the title/aria-label. Keep
  // them out of the text of the row, the summary or the legend they decorate.
  const cls = node.props && typeof node.props.className === 'string' ? node.props.className : ''
  if (cls.split(' ').includes('cdp-info')) return ''
  return textOf(node.children || [])
}

function classOf(node) {
  return node && node.props && typeof node.props.className === 'string' ? node.props.className : ''
}

function usesClass(node, name) {
  return classOf(node).split(' ').includes(name)
}

/** The ⓘ notes under a node: their full explanation, role and focusability. */
function infoUnder(node, name) {
  return findAll(node, value => value.split(' ').includes('cdp-info') && (!name || (value.split(' ').includes(name) || value.split(' ').includes('cdp-info-warn'))))
    .map(note => ({ text: note.props.title || '', aria: note.props['aria-label'] || '', role: note.props.role || '', tabIndex: note.props.tabIndex, warn: usesClass(note, 'cdp-info-warn') }))
}

function findAll(tree, match) {
  const found = []
  walk(tree, node => {
    const value = node.props && node.props.className
    if (typeof value === 'string' && match(value, node)) found.push(node)
  })
  return found
}

/** The figures the breakdown prints, so the mock can be checked numerically. */
function breakdownStats(tree) {
  const brk = findAll(tree, value => value.split(' ').includes('cdp-break'))[0]
  const rows = []
  if (brk) {
    walk(brk, node => {
      const value = node.props && node.props.className
      if (typeof value !== 'string' || !value.split(' ').includes('cdp-rows')) return
      for (const child of node.children || []) {
        if (!child || typeof child !== 'object') continue
        const classes = (child.props.className || '').split(' ')
        if (!classes.includes('cdp-row-label')) continue
        const siblings = node.children
        const index = siblings.indexOf(child)
        rows.push({
          key: String(child.props.key || '').replace(/-label$/, ''),
          label: textOf(child.children.filter(part => part && part.type !== 'i')),
          value: textOf(siblings[index + 1]),
          pct: textOf(siblings[index + 2]),
          inSplit: value.includes('cdp-rows-split'),
          className: child.props.className,
          title: child.props.title,
        })
      }
    })
  }
  const groups = findAll(tree, value => value === 'cdp-group-summary').map(node => ({
    name: textOf(node.children[0].children && node.children[0].children[0] ? node.children[0].children.slice(1) : node.children[0]),
    value: textOf(node.children[1]),
    pct: textOf(node.children[2]),
  }))
  const segs = findAll(tree, value => value.split(' ').includes('cdp-seg')).map(node => parseFloat(node.props.style.width))
  const bands = findAll(tree, value => value.split(' ').includes('cdp-band')).map(node => parseFloat(node.props.style.width))
  const legend = findAll(tree, value => value === 'cdp-legend-item').map(node => textOf(node))
  const chips = findAll(tree, value => value.split(' ').includes('cdp-cat')).map(node => textOf(node))
  const cells = findAll(tree, value => value.split(' ').includes('cdp-cell'))
  const pctNode = findAll(tree, value => value === 'cdp-tab-pct')[0]
  const titleNode = findAll(tree, value => value === 'cdp-tab-title')[0]
  const info = infoUnder(tree, null).map(note => ({ text: note.text, aria: note.aria, role: note.role, tabIndex: note.tabIndex, warn: note.warn }))
  return {
    fig: textOf(findAll(tree, value => value === 'cdp-tab-fig')[0]),
    pct: textOf(pctNode?.children?.[0]),
    caption: infoUnder(pctNode, null).map(note => note.text).join(' '),
    fallback: infoUnder(pctNode, null).some(note => note.warn),
    note: infoUnder(titleNode, null).map(note => note.text).join(' '),
    // Explanatory prose must live in ⓘ icons, never as loose paragraphs.
    looseHints: findAll(tree, value => ['cdp-hint', 'cdp-note', 'cdp-mode-caption', 'cdp-tab-sub', 'cdp-view-note'].some(name => value.split(' ').includes(name))).map(node => textOf(node)),
    sectionInfos: findAll(tree, value => value === 'cdp-section-title').map(node => ({
      title: textOf(node.children && node.children[0]),
      info: infoUnder(node, null).map(note => note.text),
    })),
    viewInfo: infoUnder(findAll(tree, value => value === 'cdp-viewhead')[0], null).map(note => note.text),
    info,
    activeModes: findAll(tree, value => value === 'cdp-mode-btn')
      .filter(node => node.props['aria-pressed'] === true)
      .map(node => textOf(node)),
    rows,
    groups,
    segs,
    bands,
    legend,
    chips,
    cells: cells.length,
    filled: cells.filter(node => (node.props.className || '').trim() !== 'cdp-cell').length,
  }
}

function stripStats(tree) {
  const contextButton = findAll(tree, value => value === 'cdp-strip')[0]
  return {
    text: textOf(tree),
    pct: textOf(findAll(contextButton, value => value === 'cdp-pct')[0]),
    fig: textOf(findAll(contextButton, value => value === 'cdp-fig')[0]),
    chips: findAll(tree, value => value.split(' ').includes('cdp-cat')).map(node => textOf(node)),
    segs: findAll(tree, value => value.split(' ').includes('cdp-seg')).map(node => parseFloat(node.props.style.width)),
    modes: findAll(tree, value => value === 'cdp-modebtn').map(node => ({ text: textOf(node), title: node.props.title, onClick: node.props.onClick })),
  }
}

/** Activate the deferred render of one consumer, as a click would. */
async function clickMode(key, label) {
  const instance = instances.get(key)
  hooks = instance.hooks
  let tree = instance.component(props)
  let target = null
  walk(tree, node => {
    const value = node.props && node.props.className
    if (target === null && (value === 'cdp-mode-btn' || value === 'cdp-modebtn') && textOf(node) === label) target = node
  })
  if (target === null) throw new Error('no mode control "' + label + '" on ' + key)
  target.props.onClick()
  return target
}

(async () => {
  // Both bases with both drawings, plus the strip in both bases. Each pane is
  // its own mounted instance with the same fake projections.
  const trees = {}
  trees.stripPressure = await renderComponent(captured.strip, 'strip-pressure', { mode: 'pressure' })
  trees.stripHeuristic = await renderComponent(captured.strip, 'strip-heuristic', { mode: 'heuristic' })
  console.log('strip segments:', countClass(trees.stripPressure, 'cdp-seg'), '/ heuristic', countClass(trees.stripHeuristic, 'cdp-seg'))
  console.log('strip family chips:', countClass(trees.stripPressure, 'cdp-cat'), 'labels:', countClass(trees.stripPressure, 'cdp-cat-label'))
  trees.barPressure = await renderComponent(captured.panel, 'bar-pressure', { view: 'bar', mode: 'pressure' })
  trees.gridPressure = await renderComponent(captured.panel, 'grid-pressure', { view: 'grid', mode: 'pressure' })
  trees.barHeuristic = await renderComponent(captured.panel, 'bar-heuristic', { view: 'bar', mode: 'heuristic' })
  trees.gridHeuristic = await renderComponent(captured.panel, 'grid-heuristic', { view: 'grid', mode: 'heuristic' })

  // Mode store: one base for the whole plugin. These two are fresh instances
  // that read the module preference, not a forced one.
  const liveStrip = await renderComponent(captured.strip, 'live-strip')
  const livePanel = await renderComponent(captured.panel, 'live-panel', { view: 'bar' })
  console.log('\n--- mode store ---')
  console.log('default mode:', modeSnapshotForCheck())
  console.log('strip pressure:', JSON.stringify(stripStats(trees.stripPressure).pct), 'fig', stripStats(trees.stripPressure).fig, 'modes', JSON.stringify(stripStats(trees.stripPressure).modes.map(m => m.text)), 'chips', JSON.stringify(stripStats(trees.stripPressure).chips))
  console.log('strip heuristic:', JSON.stringify(stripStats(trees.stripHeuristic).pct), 'fig', stripStats(trees.stripHeuristic).fig, 'chips', JSON.stringify(stripStats(trees.stripHeuristic).chips))
  await clickMode('live-strip', 'Presión')
  const afterStrip = { strip: stripStats(await renderComponent(captured.strip, 'live-strip')), panel: breakdownStats(await renderComponent(captured.panel, 'live-panel', { view: 'bar' })) }
  console.log('after strip click ->', afterStrip.strip.modes[0].text, '| stored:', storedMode, '| strip pct', afterStrip.strip.pct, 'fig', afterStrip.strip.fig, '| panel pct', afterStrip.panel.pct, 'fig', afterStrip.panel.fig, '| active', afterStrip.panel.activeModes.join(','))
  await clickMode('live-panel', 'Presión')
  const afterPanel = { strip: stripStats(await renderComponent(captured.strip, 'live-strip')), panel: breakdownStats(await renderComponent(captured.panel, 'live-panel', { view: 'bar' })) }
  console.log('after panel click ->', afterPanel.panel.activeModes.join(','), '| stored:', storedMode, '| strip pct', afterPanel.strip.pct, 'fig', afterPanel.strip.fig, '| panel pct', afterPanel.panel.pct, 'fig', afterPanel.panel.fig)
  // The strip has a single toggle that prints the active base: clicking
  // "Presión" switches it to the heuristic estimate.
  await clickMode('live-strip', 'Presión')
  const afterStrip2 = { strip: stripStats(await renderComponent(captured.strip, 'live-strip')), panel: breakdownStats(await renderComponent(captured.panel, 'live-panel', { view: 'bar' })) }
  console.log('after strip click ->', afterStrip2.strip.modes[0].text, '| stored:', storedMode, '| strip pct', afterStrip2.strip.pct, 'fig', afterStrip2.strip.fig, '| panel pct', afterStrip2.panel.pct, 'fig', afterStrip2.panel.fig)
  await clickMode('live-panel', 'Heurístico')
  // Back to pressure, the saved default, leaving it there for the page state.
  await clickMode('live-panel', 'Presión')
  await renderComponent(captured.strip, 'live-strip')
  await renderComponent(captured.panel, 'live-panel', { view: 'bar' })
  if (storedMode !== 'pressure') throw new Error('the mode store did not return to pressure')

  // ------------------------------------------------------------- fallbacks
  // A base without data must fall back to the other one and say so in the ⓘ
  // beside the usage figure, without overwriting the saved preference.
  const originalUseProjection = props.useProjection
  props.useProjection = key => key === 'contextPressure'
    ? { pressureTokens: 0, projectedTokens: 0, contextWindow: 512000 }
    : originalUseProjection(key)
  const fallbackPressure = breakdownStats(await renderComponent(captured.panel, 'fallback-pressure', { view: 'bar', mode: 'pressure' }))
  props.useProjection = originalUseProjection
  if (fallbackPressure.pct !== '48%' || !fallbackPressure.fallback || !/No hay medición de presión disponible/.test(fallbackPressure.caption)) throw new Error('pressure 0 did not fall back to the heuristic with a warning: ' + JSON.stringify({ pct: fallbackPressure.pct, fallback: fallbackPressure.fallback, caption: fallbackPressure.caption.slice(0, 160) }))
  if (fallbackPressure.activeModes.join(',') !== 'Heurístico') throw new Error('the fallback did not highlight the base actually shown')
  props.useProjection = key => key === 'contextBreakdown' ? undefined : originalUseProjection(key)
  const fallbackHeuristic = breakdownStats(await renderComponent(captured.panel, 'fallback-heuristic', { view: 'bar', mode: 'heuristic' }))
  props.useProjection = originalUseProjection
  if (fallbackHeuristic.pct !== '30%' || !fallbackHeuristic.fallback || !/No hay desglose heurístico disponible/.test(fallbackHeuristic.caption)) throw new Error('missing breakdown did not fall back to pressure with a warning: ' + JSON.stringify({ pct: fallbackHeuristic.pct, fallback: fallbackHeuristic.fallback, caption: fallbackHeuristic.caption.slice(0, 160) }))
  if (fallbackHeuristic.activeModes.join(',') !== 'Presión') throw new Error('the heuristic fallback did not highlight pressure')
  console.log('\n--- fallbacks ---')
  console.log('pressure 0 ->', fallbackPressure.pct, fallbackPressure.fig, '| active:', fallbackPressure.activeModes.join(','), '| warn ⓘ:', fallbackPressure.fallback, '|', fallbackPressure.caption.slice(0, 100))
  console.log('no breakdown ->', fallbackHeuristic.pct, fallbackHeuristic.fig, '| active:', fallbackHeuristic.activeModes.join(','), '| warn ⓘ:', fallbackHeuristic.fallback, '|', fallbackHeuristic.caption.slice(0, 100))

  console.log('\n--- figures ---')
  let infoNotes = 0
  for (const [name, tree] of Object.entries(trees)) {
    if (name.startsWith('strip')) { const s = stripStats(tree); console.log(name, s.pct, s.fig, 'segs', s.segs.length, 'sum', s.segs.reduce((a, b) => a + b, 0).toFixed(3), 'chips', s.chips.join(' | ')); continue }
    const s = breakdownStats(tree)
    const split = s.rows.filter(row => !row.inSplit)
    if (name === 'barPressure') {
      infoNotes = s.info.length
      console.log('\n--- info icons (pressure bar) ---')
      console.log('info icons:', s.info.length, '| loose prose paragraphs:', s.looseHints.length, '| all role=note:', s.info.every(note => note.role === 'note'), '| all aria=title:', s.info.every(note => note.aria === note.text && note.text.length > 20), '| focusable:', s.info.every(note => note.tabIndex === 0))
      console.log('usage ⓘ:', s.caption.slice(0, 150))
      console.log('title ⓘ:', s.note.slice(0, 110))
      for (const section of s.sectionInfos) console.log('section ⓘ', section.title, '=>', (section.info[0] || '').slice(0, 90))
      const names = s.info.map(note => note.text.slice(0, 42))
      console.log('row-level examples:', names.filter(text => /tokens|runs|root|uncached|what it returned|only user|summaries|definitions plus|calls plus|own share/i.test(text)).slice(0, 8).join(' || '))
    }
    console.log('\n' + name, s.pct, s.fig, '| caption:', s.caption.slice(0, 70))
    console.log('  split rows:', split.length, split.map(row => row.label + ' ' + row.value + ' ' + row.pct).join(' | '))
    console.log('  groups:', s.groups.map(g => g.name + ' ' + g.value + ' ' + g.pct).join(' | '))
    console.log('  legend:', s.legend.join(' | '), '| bands sum', s.bands.reduce((a, b) => a + b, 0).toFixed(3), '| segs', s.segs.length, 'sum', s.segs.reduce((a, b) => a + b, 0).toFixed(3), '| filled', s.filled, '/', s.cells)
  }
  if (infoNotes === 0) throw new Error('the panel printed no info icons')

  // ------------------------------------------------------- numeric coherence
  // The mock is the regression check for the two bases: in either mode the
  // rows, the groups, the legend, the bar and the grid must add up to the
  // headline, and the accounting rows must follow the same total.
  const parseCompact = text => {
    const m = String(text).replace('~', '').trim().match(/^([\d.,]+)([KM])?$/)
    if (!m) return NaN
    let value = parseFloat(m[1].replace(',', '.'))
    if (m[2] === 'K') value *= 1000
    if (m[2] === 'M') value *= 1e6
    return value
  }
  const parsePct = text => parseFloat(String(text).replace('%', '').replace(',', '.'))
  const sum = list => list.reduce((total, value) => total + value, 0)
  const near = (actual, expected, tolerance, label) => {
    if (!(Math.abs(actual - expected) <= tolerance)) throw new Error(label + ': ' + actual + ' vs ' + expected + ' (tolerance ' + tolerance + ')')
  }
  const capacity = 512000
  const checks = []
  for (const mode of ['pressure', 'heuristic']) {
    const bar = breakdownStats(trees['bar' + mode[0].toUpperCase() + mode.slice(1)])
    const grid = breakdownStats(trees['grid' + mode[0].toUpperCase() + mode.slice(1)])
    const rows = bar.rows.filter(row => !row.inSplit)
    const used = parseCompact(bar.fig.split('/')[0])
    const share = used / capacity * 100
    const rowSum = sum(rows.map(row => parseCompact(row.value)))
    const groupSum = sum(bar.groups.map(group => parseCompact(group.value)))
    const rowPct = sum(rows.map(row => parsePct(row.pct)))
    const legendPct = sum(bar.legend.map(item => parsePct((item.match(/([\d.,]+)%/) || [])[0] || '')))
    const segSum = sum(bar.segs)
    const bandSum = sum(bar.bands)
    near(rowSum, used, 1000, mode + ' rows sum to the headline')
    near(groupSum, used, 1000, mode + ' groups sum to the headline')
    near(rowSum, groupSum, 1000, mode + ' rows and groups agree')
    near(rowPct, share, 0.3, mode + ' row percentages add to the share')
    near(legendPct, share, 0.3, mode + ' legend percentages add to the share')
    near(segSum, share, 0.2, mode + ' bar segments fill the share')
    near(bandSum, share, 0.2, mode + ' family bands fill the share')
    if (bar.filled !== 0 || grid.filled !== Math.round(share / 100 * 400)) throw new Error(mode + ' grid boxes do not match the share: ' + grid.filled)
    if (grid.cells !== 400) throw new Error(mode + ' grid is not 400 boxes')
    if (bar.groups.length !== 3 || bar.legend.length !== 3 || bar.bands.length !== 3) throw new Error(mode + ' families are not three')
    if (bar.segs.length !== rows.length) throw new Error(mode + ' bar segments do not match the rows')
    if (bar.info.length === 0 || bar.looseHints.length !== 0) throw new Error(mode + ' explanatory prose is not folded into ⓘ icons')
    if (!bar.info.every(note => note.role === 'note' && note.aria === note.text && note.tabIndex === 0 && note.text.length > 20)) throw new Error(mode + ' ⓘ notes are not complete focusable notes')
    if (bar.viewInfo.length !== 1 || grid.viewInfo.length !== 0) throw new Error(mode + ' the view note is not only on the bar')
    const free = bar.rows.find(row => row.key === 'free')
    near(parseCompact(free.value), capacity - used, 1000, mode + ' free space is capacity minus used')
    checks.push({ mode, used, share: Math.round(share * 100) / 100, rowSum: Math.round(rowSum), groupSum: Math.round(groupSum), rowPct: Math.round(rowPct * 100) / 100, legendPct: Math.round(legendPct * 100) / 100, segSum: Math.round(segSum * 100) / 100, bandSum: Math.round(bandSum * 100) / 100, filled: grid.filled, info: bar.info.length })
  }
  const pressureBar = breakdownStats(trees.barPressure)
  const heuristicBar = breakdownStats(trees.barHeuristic)
  const sinceCache = mode => parseCompact(breakdownStats(trees['bar' + mode[0].toUpperCase() + mode.slice(1)]).rows.find(row => row.key === 'sinceCache').value)
  if (sinceCache('pressure') !== sinceCache('heuristic')) throw new Error('Since cache must not change with the mode')
  if (pressureBar.fig === heuristicBar.fig) throw new Error('the two bases printed the same total in the mock')
  if (pressureBar.info.length !== heuristicBar.info.length) throw new Error('the two bases print different numbers of ⓘ notes')
  if (source.includes("'view.grid.note'") || source.includes('boxSize')) throw new Error('the box-size message is still in the source')
  console.log('\n--- coherence checks ---')
  for (const check of checks) console.log(JSON.stringify(check))
  console.log('ALL MOCK CHECKS PASSED')

  console.log('events calls:', sessionRemote.calls)
  console.log('panel rows:', countClass(trees.barPressure, 'cdp-row-label'), 'break:', countClass(trees.barPressure, 'cdp-break'))
  console.log('bar view segments:', countClass(trees.barPressure, 'cdp-seg'), 'grid cells:', countClass(trees.gridPressure, 'cdp-cell'))
  const stripBox = (id, label, tree) => '<div class="cdp-stripcase" id="' + id + '"><div class="cdp-stripname">' + label + '</div><div class="cdp-mock-strip">' + serialize(tree) + '</div></div>'
  const pane = (id, tree) => '<div class="cdp-pane" id="' + id + '">' + serialize(tree) + '</div>'
  const body = '<div id="strips">'
    + stripBox('strip-pressure', 'Franja · modo presión', trees.stripPressure)
    + stripBox('strip-heuristic', 'Franja · modo heurístico', trees.stripHeuristic)
    + '</div>'
    + '<div id="panes">'
    + pane('pane-bar-pressure', trees.barPressure)
    + pane('pane-grid-pressure', trees.gridPressure)
    + pane('pane-bar-heuristic', trees.barHeuristic)
    + pane('pane-grid-heuristic', trees.gridHeuristic)
    + '</div>'
  const page = `<!doctype html>
<html lang="${activeLocale}">
<head>
<meta charset="utf-8">
<title>context-detail panel and strip</title>
<style>
  :root {
    color-scheme: dark;
    --dsw-alias-label-primary: #f5f6f7;
    --dsw-alias-label-secondary: #9aa3ad;
    --dsw-alias-brand-primary: #4c8dff;
    --dsw-alias-state-success-primary: #3fb950;
    --dsw-alias-state-error-primary: #f25a5a;
    --dsw-alias-state-warn-primary: #d29922;
    --dsw-alias-state-idle-primary: #3a3f46;
    --dsw-alias-bg-layer-2: #23262b;
    --dsw-alias-border-l1: #33373d;
    --dsh-composer-side-clearance: 16px;
    --dsh-composer-card-max-width: 952px;
  }
  body { margin: 0; background: #17191c; }
  #strips { width: 952px; margin: 16px; }
  .cdp-stripcase { margin: 0 0 14px; }
  .cdp-stripname { font: 11px ui-monospace, Consolas, monospace; color: #9aa3ad; margin: 0 0 4px 2px; }
  #panes { display: flex; align-items: flex-start; gap: 20px; padding: 0 16px 24px; }
  .cdp-pane { width: 335px; flex: 0 0 auto; overflow: hidden; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; }
${css}
</style>
</head>
<body>
${body}
<script>
  const panes = () => [...document.querySelectorAll('.cdp-pane')]
  const boxes = () => [...document.querySelectorAll('.cdp-stripcase')]
  const colors = nodes => [...new Set(nodes.map(node => getComputedStyle(node).backgroundColor))]
  window.mockPanel = {
    measure(width) {
      const out = {}
      for (const pane of panes()) {
        if (width) pane.style.width = width + 'px'
        const grids = [...pane.querySelectorAll('.cdp-rows, .cdp-toolrows, .cdp-list')]
        const report = grids.map(grid => {
          const columns = new Map()
          for (const cell of grid.children) {
            const key = cell.className.split(' ')[0]
            if (!columns.has(key)) columns.set(key, new Set())
            columns.get(key).add(Math.round(cell.getBoundingClientRect().right))
          }
          const ok = [...columns.values()].every(set => set.size <= 1)
          return { grid: grid.className, ok, columns: [...columns.entries()].map(([key, set]) => key + ':' + [...set].join('/')) }
        })
        const cells = [...pane.querySelectorAll('.cdp-cell')]
        const filled = cells.filter(cell => cell.className.trim() !== 'cdp-cell')
        const rect = cells.length > 0 ? cells[0].getBoundingClientRect() : null
        const active = pane.querySelector('.cdp-switch-btn[aria-pressed="true"]')
        const groups = [...pane.querySelectorAll('.cdp-group')]
        out[pane.id] = {
          width: Math.round(pane.getBoundingClientRect().width),
          aligned: report.every(item => item.ok),
          grids: report.length,
          broken: report.filter(item => !item.ok),
          segments: pane.querySelectorAll('.cdp-seg').length,
          cells: cells.length,
          filled: filled.length,
          groups: groups.length,
          groupsOpen: groups.filter(group => group.open).length,
          legend: pane.querySelectorAll('.cdp-legend-item').length,
          bands: pane.querySelectorAll('.cdp-band').length,
          bandColors: colors([...pane.querySelectorAll('.cdp-band')]).length,
          segmentCellColors: colors(cells.filter(cell => /cdp-cell-/.test(cell.className) && !/^cdp-cell$/.test(cell.className))).length,
          cellWidth: rect ? Math.round(rect.width * 100) / 100 : null,
          cellHeight: rect ? Math.round(rect.height * 100) / 100 : null,
          cellColors: colors(filled).length,
          segmentColors: colors([...pane.querySelectorAll('.cdp-seg')]).length,
          activeView: active ? active.textContent : null,
          switches: pane.querySelectorAll('.cdp-switch-btn').length,
          activeMode: (pane.querySelector('.cdp-mode-btn[aria-pressed="true"]') || {}).textContent || null,
          modeButtons: pane.querySelectorAll('.cdp-mode-btn').length,
          caption: (pane.querySelector('.cdp-mode-caption') || {}).textContent || '',
          captionFallback: !!(pane.querySelector('.cdp-mode-caption.cdp-mode-fallback')),
          tabFig: (pane.querySelector('.cdp-tab-fig') || {}).textContent || '',
          tabPct: (pane.querySelector('.cdp-tab-pct') || {}).textContent || '',
          tabSub: (pane.querySelector('.cdp-tab-sub') || {}).textContent || '',
          groupText: [...pane.querySelectorAll('.cdp-group-summary')].map(node => node.textContent),
          legendText: [...pane.querySelectorAll('.cdp-legend-item')].map(node => node.textContent),
          breakRows: [...pane.querySelectorAll('.cdp-break .cdp-rows')].map(grid => [...grid.children].map(cell => cell.textContent)),
          segWidths: [...pane.querySelectorAll('.cdp-seg')].map(node => Math.round(node.getBoundingClientRect().width * 100) / 100),
          bandWidths: [...pane.querySelectorAll('.cdp-band')].map(node => Math.round(node.getBoundingClientRect().width * 100) / 100),
        }
      }
      return out
    },
    strip(width, id) {
      const box = document.getElementById(id || 'strip-pressure')
      if (width) box.style.width = width + 'px'
      const root = box.querySelector('.cdp-root')
      const left = box.querySelector('.cdp-side-left')
      const right = box.querySelector('.cdp-side-right')
      const cache = left.querySelector('.cdp-strip')
      const cacheRect = cache ? cache.getBoundingClientRect() : null
      const chips = [...box.querySelectorAll('.cdp-cat')]
      const sessionNode = box.querySelector('.cdp-cache-session')
      return {
        width: Math.round(root.getBoundingClientRect().width),
        cacheWidth: cacheRect ? Math.round(cacheRect.width) : null,
        cacheNeeded: cache ? cache.scrollWidth : null,
        cacheClipped: cache ? cacheRect.width < cache.scrollWidth - 1 : false,
        rightWidth: Math.round(right.getBoundingClientRect().width),
        rightNeeded: right.scrollWidth,
        rightClipped: right.scrollWidth > right.clientWidth + 1,
        cats: chips.length,
        catsVisible: chips.filter(chip => getComputedStyle(chip).display !== 'none').length,
        labels: chips.filter(chip => getComputedStyle(chip.querySelector('.cdp-cat-label') || chip).display !== 'none').length,
        values: chips.filter(chip => getComputedStyle(chip.querySelector('.cdp-cat-val') || chip).display !== 'none').length,
        chipText: chips.map(chip => chip.textContent),
        fig: getComputedStyle(box.querySelector('.cdp-fig')).display !== 'none',
        cacheSession: sessionNode ? getComputedStyle(sessionNode).display !== 'none' : null,
        barWidth: Math.round(box.querySelector('.cdp-bar').getBoundingClientRect().width),
        modeText: (box.querySelector('.cdp-modebtn') || {}).textContent || null,
        modeDisplay: box.querySelector('.cdp-modebtn') ? getComputedStyle(box.querySelector('.cdp-modebtn')).display : null,
        modes: box.querySelectorAll('.cdp-modebtn').length,
        leftClipped: left.scrollWidth > left.clientWidth + 1,
        leftWidth: Math.round(left.getBoundingClientRect().width),
        pctText: box.querySelector('.cdp-strip:not(.cdp-cache) .cdp-pct').textContent,
        figText: (box.querySelector('.cdp-fig') || {}).textContent || '',
      }
    },
    // The bar and the box grid must paint a row with the same colour: every
    // filled box is compared with the swatch of its row in the bar view.
    palette() {
      const bar = document.getElementById('pane-bar-pressure')
      const grid = document.getElementById('pane-grid-pressure')
      const rowColor = key => getComputedStyle(bar.querySelector('.cdp-dot-' + key)).backgroundColor
      const cells = [...grid.querySelectorAll('.cdp-cell')]
      const cellKeys = [...new Set(cells
        .map(cell => (cell.className.match(/cdp-cell-([a-z]+)/) || [])[1])
        .filter(Boolean))]
      const mismatched = cellKeys.filter(key => {
        const cell = grid.querySelector('.cdp-cell-' + key)
        return getComputedStyle(cell).backgroundColor !== rowColor(key)
      })
      return {
        segments: [...new Set([...bar.querySelectorAll('.cdp-seg')].map(node => getComputedStyle(node).backgroundColor))],
        dots: [...new Set([...bar.querySelectorAll('.cdp-row-label .cdp-swatch')].map(node => getComputedStyle(node).backgroundColor))],
        cellKeys,
        mismatched,
      }
    },
    /** The numeric side of the page: text and ratios of every pane and strip. */
    numbers() {
      const num = text => parseFloat(String(text).replace(',', '.'))
      return {
        panes: panes().map(pane => ({
          id: pane.id,
          activeMode: (pane.querySelector('.cdp-mode-btn[aria-pressed="true"]') || {}).textContent || null,
          tabFig: (pane.querySelector('.cdp-tab-fig') || {}).textContent || '',
          tabPct: (pane.querySelector('.cdp-tab-pct') || {}).textContent || '',
          tabSub: (pane.querySelector('.cdp-tab-sub') || {}).textContent || '',
          caption: (pane.querySelector('.cdp-mode-caption') || {}).textContent || '',
          note: (pane.querySelector('.cdp-note') || {}).textContent || '',
          groupText: [...pane.querySelectorAll('.cdp-group-summary')].map(node => node.textContent),
          legendText: [...pane.querySelectorAll('.cdp-legend-item')].map(node => node.textContent),
          rows: [...pane.querySelectorAll('.cdp-break .cdp-rows')].map(grid => [...grid.children].map(cell => cell.textContent)),
          segs: [...pane.querySelectorAll('.cdp-seg')].map(node => node.textContent),
          bands: [...pane.querySelectorAll('.cdp-band')].map(node => node.textContent),
          filled: [...pane.querySelectorAll('.cdp-cell')].filter(cell => cell.className.trim() !== 'cdp-cell').length,
          cells: pane.querySelectorAll('.cdp-cell').length,
          sectionMeta: [...pane.querySelectorAll('.cdp-section-meta')].map(node => node.textContent),
          toolRows: [...pane.querySelectorAll('.cdp-toolrows, .cdp-rows-tight, .cdp-list, .cdp-hit')].map(node => node.textContent),
        })),
        strips: boxes().map(box => ({
          id: box.id,
          text: box.textContent,
          pct: (box.querySelector('.cdp-strip:not(.cdp-cache) .cdp-pct') || {}).textContent || '',
          fig: (box.querySelector('.cdp-fig') || {}).textContent || '',
          mode: (box.querySelector('.cdp-modebtn') || {}).textContent || '',
        })),
      }
    },
  }
</script>
</body>
</html>
`
  fs.writeFileSync(path.join(__dirname, 'panel.html'), page)
  console.log('dev/panel.html written (' + page.length + ' bytes)')
})().catch(error => { console.error(error); process.exitCode = 1 })

function modeSnapshotForCheck() {
  return storedMode || 'pressure'
}
