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

    // Tokenize: skip raw whitespace, generate normalized indentation from stack depth.
    // depth formula: open tags → stack.length + 1 (before push); close tags → stack.length.
    // The +1 accounts for the <div class="table"> wrapper added at the end.
    let html = ''
    let i = 0
    let elementIndex = 0
    const stack = []

    while (i < raw.length) {
      // Skip all raw whitespace — indentation is generated below
      if (raw[i] !== '<') {
        while (i < raw.length && raw[i] !== '<') i++
        continue
      }

      i++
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
          i++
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
      i++

      // Indentation: +1 for wrapper on open tags; close tags share parent's depth
      const depth = isClose ? stack.length : stack.length + 1
      html += '\n' + '  '.repeat(depth)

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

    // Wrap in <div class="table">; html already starts with '\n  <first-tag>'
    const wOpen = '<span class="mw-br">&lt;</span><span class="mw-tag">div</span> <span class="mw-attr">class</span><span class="mw-br">=</span><span class="mw-str">"table"</span><span class="mw-br">&gt;</span>'
    const wClose = '\n<span class="mw-br">&lt;/</span><span class="mw-tag">div</span><span class="mw-br">&gt;</span>'
    return wOpen + html + wClose
  }

  let highlightedMarkup = $derived(buildHighlightedMarkup(markup, selector))
  let lineCount = $derived(highlightedMarkup.split('\n').length)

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

<section class="markup-card panel">
  <header class="markup-card__header panel__head">
    <span class="label">{t.ui.markupLabel}</span>
    <span class="panel__file">table.html</span>
  </header>
  <div class="code">
    <div class="code__gutter">
      {#each { length: lineCount } as _, i}<div>{i + 1}</div>{/each}
    </div>
    <div class="code__src">
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <pre
        class="markup-pre"
        bind:this={preEl}
        onmouseover={handleMouseover}
        onmouseleave={handleMouseleave}
      >{@html highlightedMarkup}</pre>
    </div>
  </div>
</section>
