<script>
  let { markup, selector, t, hoveredIndex = -1, onhover } = $props()

  const rxhtmlTag = /(<([\w:]+)[^>]*)\/>/gi

  function buildHighlightedMarkup(raw, sel) {
    const processed = raw.replace(rxhtmlTag, (_, front, tag) => `${front}></${tag}>`)
    const container = document.createElement('div')
    container.innerHTML = processed
    const allEls = [...container.querySelectorAll('*')]

    let targetSet
    try {
      targetSet = new Set([...container.querySelectorAll(sel)])
    } catch {
      targetSet = new Set()
    }
    const targetIndices = new Set(
      allEls.map((el, i) => (targetSet.has(el) ? i : -1)).filter(i => i >= 0)
    )

    // Tokenize over the original markup string
    let html = ''
    let i = 0
    let elementIndex = 0
    const stack = [] // open-element indices for close-tag pairing

    while (i < raw.length) {
      if (raw[i] !== '<') {
        const start = i
        while (i < raw.length && raw[i] !== '<') i++
        html += raw.slice(start, i)
        continue
      }

      i++ // skip '<'

      const isClose = raw[i] === '/'
      if (isClose) i++

      const nameStart = i
      while (i < raw.length && /[\w:]/.test(raw[i])) i++
      const tagName = raw.slice(nameStart, i)

      let inner = '<span class="mw-br">&lt;</span>'
      if (isClose) inner += '<span class="mw-br">/</span>'
      inner += `<span class="mw-tag">${tagName}</span>`

      let isSelfClosing = false
      while (i < raw.length && raw[i] !== '>') {
        if (raw[i] === '/' && raw[i + 1] === '>') {
          isSelfClosing = true
          inner += '<span class="mw-br">/</span>'
          i++ // land on '>'
        } else if (raw[i] === '"') {
          let val = '"'
          i++
          while (i < raw.length && raw[i] !== '"') val += raw[i++]
          val += '"'
          i++
          inner += `<span class="mw-str">${val}</span>`
        } else if (/[\w-]/.test(raw[i])) {
          let name = ''
          while (i < raw.length && /[\w:-]/.test(raw[i])) name += raw[i++]
          inner += `<span class="mw-attr">${name}</span>`
        } else if (raw[i] === '=') {
          inner += '<span class="mw-br">=</span>'
          i++
        } else {
          inner += raw[i++]
        }
      }

      inner += '<span class="mw-br">&gt;</span>'
      i++ // skip '>'

      if (!isClose) {
        const myIdx = elementIndex++
        const isTarget = targetIndices.has(myIdx)
        if (!isSelfClosing) stack.push(myIdx)
        const cls = 'mw-el' + (isTarget ? ' mw-el--target' : '')
        html += `<span class="${cls}" data-el-idx="${myIdx}">${inner}</span>`
      } else {
        const myIdx = stack.length > 0 ? stack[stack.length - 1] : -1
        stack.pop()
        if (myIdx >= 0) {
          html += `<span class="mw-cl" data-el-idx="${myIdx}">${inner}</span>`
        } else {
          html += inner
        }
      }
    }

    // Wrap in <div class="table"> like the original, trim leading newline
    const wOpen = '<span class="mw-br">&lt;</span><span class="mw-tag">div</span> <span class="mw-attr">class</span><span class="mw-br">=</span><span class="mw-str">"table"</span><span class="mw-br">&gt;</span>'
    const wClose = '<span class="mw-br">&lt;/</span><span class="mw-tag">div</span><span class="mw-br">&gt;</span>'
    const body = html.replace(/^\n/, '').replace(/\s+$/, '')
    return wOpen + '\n' + body + '\n' + wClose
  }

  let highlightedMarkup = $derived(buildHighlightedMarkup(markup, selector))

  let preEl = $state(null)

  // Highlight markup element when board is hovered
  $effect(() => {
    if (!preEl) return
    preEl.querySelectorAll('.mw-el--hovered, .mw-cl--hovered').forEach(el => {
      el.classList.remove('mw-el--hovered', 'mw-cl--hovered')
    })
    if (hoveredIndex >= 0) {
      preEl.querySelectorAll(`[data-el-idx="${hoveredIndex}"]`).forEach(el => {
        el.classList.add(el.classList.contains('mw-cl') ? 'mw-cl--hovered' : 'mw-el--hovered')
      })
    }
  })

  function handleMouseover(e) {
    const el = e.target.closest('[data-el-idx]')
    onhover?.(el ? parseInt(el.dataset.elIdx) : -1)
  }

  function handleMouseleave() {
    onhover?.(-1)
  }
</script>

<div class="markup-card">
  <header class="markup-card__header">
    <span class="lesson-card__label">🗂 {t.ui.markupLabel}</span>
  </header>
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <pre
    class="markup-pre"
    bind:this={preEl}
    onmouseover={handleMouseover}
    onmouseleave={handleMouseleave}
  >{@html highlightedMarkup}</pre>
</div>
