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
    void onSubscribe
    return getSnapshot()
  },
}

// --------------------------------------------------------------- fake host
const dicts = {}
const captured = {}
let activeLocale = 'es'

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
  effect(effect) {
    const dispose = effect()
    return typeof dispose === 'function' ? dispose : () => {}
  },
  slots: {
    register(definition, component) {
      captured[definition && definition.name === 'conversation.input.dock' ? 'strip' : 'panel'] = component
      return () => {}
    },
    inject(name, run) { if (name === 'conversation.input.dock') run() },
  },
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
  get(name) {
    if (name === 'remote.session') return sessionRemote
    if (name === 'remote.skills') return null
    return undefined
  },
  remote: {},
}

// ----------------------------------------------------------- load the module
const sandbox = {
  window: { __ModuleLoader__: { load(definition) { captured.definition = definition } } },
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
const pressure = { pressureTokens: 246900, projectedTokens: 246900, contextWindow: 512000 }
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
async function renderComponent(component, view) {
  forcedView = view || null
  hooks = []
  let tree = null
  for (let pass = 0; pass < 6; pass += 1) {
    hookIndex = 0
    effects = []
    tree = component(props)
    for (const effect of effects) {
      try { effect() } catch (error) { console.log('[effect error]', error && error.message) }
    }
    await sleep(30)
  }
  forcedView = null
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

renderComponent(captured.strip)
  .then(stripTree => {
    console.log('strip segments:', countClass(stripTree, 'cdp-seg'))
    console.log('strip family chips:', countClass(stripTree, 'cdp-cat'), 'labels:', countClass(stripTree, 'cdp-cat-label'))
    return renderComponent(captured.panel, 'bar')
      .then(barTree => renderComponent(captured.panel, 'grid').then(gridTree => ({ stripTree, barTree, gridTree })))
  })
  .then(({ stripTree, barTree, gridTree }) => {
  console.log('events calls:', sessionRemote.calls)
  console.log('panel rows:', countClass(barTree, 'cdp-row-label'), 'break:', countClass(barTree, 'cdp-break'))
  console.log('bar view segments:', countClass(barTree, 'cdp-seg'), 'grid cells:', countClass(gridTree, 'cdp-cell'))
  const body = '<div id="stripbox"><div class="cdp-mock-strip">' + serialize(stripTree) + '</div></div>'
    + '<div id="panes">'
    + '<div class="cdp-pane" id="pane-bar">' + serialize(barTree) + '</div>'
    + '<div class="cdp-pane" id="pane-grid">' + serialize(gridTree) + '</div>'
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
  #stripbox { width: 952px; margin: 16px; }
  #panes { display: flex; align-items: flex-start; gap: 20px; padding: 0 16px 24px; }
  .cdp-pane { width: 335px; flex: 0 0 auto; overflow: hidden; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; }
${css}
</style>
</head>
<body>
${body}
<script>
  const panes = () => [...document.querySelectorAll('.cdp-pane')]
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
        }
      }
      return out
    },
    strip(width) {
      const box = document.getElementById('stripbox')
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
      }
    },
    // The bar and the box grid must paint a row with the same colour: every
    // filled box is compared with the swatch of its row in the bar view.
    palette() {
      const bar = document.getElementById('pane-bar')
      const grid = document.getElementById('pane-grid')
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
  }
</script>
</body>
</html>
`
  fs.writeFileSync(path.join(__dirname, 'panel.html'), page)
  console.log('dev/panel.html written (' + page.length + ' bytes)')
})
