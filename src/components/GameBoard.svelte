<script>
  import { SERVICE_CLASSES } from '../lib/validateSelector.js'

  let { markup, selector, boardEl = $bindable(null), hoveredIndex = -1, onhover } = $props()

  let tableEl = $state(null)
  let tooltipText = $state('')
  let tooltipVisible = $state(false)
  let tooltipX = $state(0)
  let tooltipY = $state(0)
  let locallyHovered = $state(false)

  // jQuery's rxhtmlTag: converts <bed/> → <bed></bed>
  // Without this, browsers nest unknown self-closing elements instead of making them siblings,
  // breaking selectors like `bed + cat` and `:nth-child(3)`.
  const rxhtmlTag = /(<([\w:]+)[^>]*)\/>/gi
  function processMarkup(raw) {
    return raw.replace(rxhtmlTag, (_, front, tag) => `${front}></${tag}>`)
  }

  let processedMarkup = $derived(processMarkup(markup))

  // Apply strobe 200ms after markup/selector change (matches original jQuery timing)
  $effect(() => {
    const _markup = processedMarkup
    const _selector = selector
    if (!tableEl) return

    tableEl.querySelectorAll('.strobe').forEach(el => el.classList.remove('strobe'))

    const timer = setTimeout(() => {
      if (!tableEl) return
      try {
        tableEl.querySelectorAll(_selector).forEach(el => el.classList.add('strobe'))
      } catch { /* invalid selector — no strobe */ }
    }, 200)

    return () => clearTimeout(timer)
  })

  $effect(() => { boardEl = tableEl })

  // Highlight board element when markup is hovered (cross-link from MarkupViewer)
  $effect(() => {
    if (!tableEl) return
    tableEl.querySelectorAll('.enhance').forEach(el => el.classList.remove('enhance'))

    if (hoveredIndex >= 0 && !locallyHovered) {
      const el = [...tableEl.querySelectorAll('*')][hoveredIndex]
      if (el) {
        el.classList.add('enhance')
        const rect = el.getBoundingClientRect()
        tooltipX = rect.left + rect.width / 2
        tooltipY = rect.top
        tooltipText = getElementHtml(el)
        tooltipVisible = true
      }
    } else if (!locallyHovered) {
      tooltipVisible = false
    }
  })

  // Tooltip shows the element as written in the level markup — without the game's service classes
  function getElementHtml(el) {
    const tag = el.tagName.toLowerCase()
    const attrs = [...el.attributes]
      .map(a => a.name === 'class'
        ? { name: a.name, value: [...el.classList].filter(c => !SERVICE_CLASSES.includes(c)).join(' ') }
        : a)
      .filter(a => a.name !== 'class' || a.value)
      .map(a => a.value ? `${a.name}="${a.value}"` : a.name)
      .join(' ')
    return attrs ? `&lt;${tag} ${attrs}&gt;` : `&lt;${tag}&gt;`
  }

  function handleMouseover(e) {
    const target = e.target
    if (!tableEl || target === tableEl) return
    locallyHovered = true
    tooltipText = getElementHtml(target)
    tooltipVisible = true
    const idx = [...tableEl.querySelectorAll('*')].indexOf(target)
    onhover?.(idx)
  }

  // Track cursor on every move so tooltip stays glued to the pointer
  function handleMousemove(e) {
    tooltipX = e.clientX
    tooltipY = e.clientY
  }

  function handleMouseleave() {
    locallyHovered = false
    tooltipVisible = false
    onhover?.(-1)
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  class="table"
  bind:this={tableEl}
  onmouseover={handleMouseover}
  onmousemove={handleMousemove}
  onmouseleave={handleMouseleave}
>
  {@html processedMarkup}
</div>

<!--
  position:fixed + transform:translate(-50%, -100%) centres the tooltip above the cursor.
  Coordinates come from clientX/Y so the tooltip stays attached as the cursor moves.
-->
<div
  class="helper"
  class:visible={tooltipVisible}
  style="left:{tooltipX}px; top:{tooltipY - 10}px"
>
  {@html tooltipText}
</div>
