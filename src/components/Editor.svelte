<script>
  let { placeholder, enterLabel, label, comment, intro, shake, resetKey = 0, onsubmit } = $props()

  let value = $state('')
  let inputEl = $state(null)

  // Lines shown after the input row, styled like a .css file
  let lines = $derived([
    { text: '{' },
    { text: '  ' + comment, cm: true },
    { text: '}' },
  ])

  // Clear input and re-focus when level changes (resetKey increments).
  // Also runs on mount (resetKey = 0) to autofocus the field initially.
  $effect(() => {
    if (resetKey) value = ''
    inputEl?.focus()
  })

  function submit() {
    onsubmit(value)
  }

  function handleKeydown(e) {
    if (e.key === 'Enter') submit()
  }
</script>

<section class="editor panel" class:shake>
  <header class="panel__head">
    <span class="label">{label}</span>
    <span class="panel__file">style.css</span>
  </header>
  {#if intro}
    <p class="editor__intro" id="first-level-hint">{intro}</p>
  {/if}
  <div class="code">
    <div class="code__gutter">
      {#each { length: lines.length + 1 } as _, i}<div>{i + 1}</div>{/each}
    </div>
    <div class="code__src">
      <div class="css-editor">
        <input
          type="text"
          bind:value
          bind:this={inputEl}
          {placeholder}
          aria-label={placeholder}
          aria-describedby={intro ? 'first-level-hint' : undefined}
          onkeydown={handleKeydown}
          autocomplete="off"
          autocorrect="off"
          autocapitalize="off"
          spellcheck="false"
        />
        <button class="enter-button" onclick={submit}>{enterLabel}</button>
      </div>
      {#each lines as line}
        <div class="code__line" class:cm={line.cm}>{line.text}</div>
      {/each}
    </div>
  </div>
</section>
