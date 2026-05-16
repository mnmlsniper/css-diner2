<script>
  let { placeholder, enterLabel, shake, resetKey = 0, onsubmit } = $props()

  let value = $state('')
  let inputEl = $state(null)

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

<div class="editor" class:shake>
  <div class="css-editor">
    <input
      type="text"
      bind:value
      bind:this={inputEl}
      {placeholder}
      onkeydown={handleKeydown}
      autocomplete="off"
      autocorrect="off"
      autocapitalize="off"
      spellcheck="false"
    />
    <button class="enter-button" onclick={submit}>{enterLabel}</button>
  </div>
</div>
