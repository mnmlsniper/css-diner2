<script>
  let { markup, selector, boardEl = $bindable(null) } = $props()

  let tableEl = $state(null)
  let tooltipText = $state('')
  let tooltipVisible = $state(false)
  let tooltipX = $state(0)
  let tooltipY = $state(0)

  // jQuery's rxhtmlTag regex — converts <plate/> to <plate></plate>
  // so the browser doesn't nest elements (matches original jQuery behavior)
  const rxhtmlTag = /(<([\w:]+)[^>]*)\/>/gi
  function processMarkup(raw) {
    return raw.replace(rxhtmlTag, (_, front, tag) => `${front}></${tag}>`)
  }

  let processedMarkup = $derived(processMarkup(markup))

  // Apply strobe after 200ms when markup or selector changes (matches original timing)
  $effect(() => {
    // Track reactive dependencies
    const _markup = processedMarkup
    const _selector = selector

    if (!tableEl) return

    // Clear previous strobe
    tableEl.querySelectorAll('.strobe').forEach(el => el.classList.remove('strobe'))

    const timer = setTimeout(() => {
      if (!tableEl) return
      try {
        tableEl.querySelectorAll(_selector).forEach(el => el.classList.add('strobe'))
      } catch {
        // invalid selector — no strobe
      }
    }, 200)

    return () => clearTimeout(timer)
  })

  // Expose the inner table element for parent to use in validation
  $effect(() => {
    boardEl = tableEl
  })

  function getElementHtml(el) {
    const tag = el.tagName.toLowerCase()
    const attrs = [...el.attributes]
      .filter(a => a.name !== 'class' || a.value.trim())
      .map(a => a.value ? `${a.name}="${a.value}"` : a.name)
      .join(' ')
    return attrs ? `&lt;${tag} ${attrs}&gt;` : `&lt;${tag}&gt;`
  }

  function handleMouseover(e) {
    const target = e.target
    if (!tableEl || target === tableEl) return
    tooltipText = getElementHtml(target)
    tooltipVisible = true
  }

  function handleMouseleave() {
    tooltipVisible = false
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  class="table"
  bind:this={tableEl}
  onmouseover={handleMouseover}
  onmouseleave={handleMouseleave}
>
  {@html processedMarkup}
</div>

<div class="helper" class:visible={tooltipVisible}>
  {@html tooltipText}
</div>
