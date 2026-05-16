<script>
  let { placeholder, enterLabel, shake, onsubmit } = $props()

  let value = $state('')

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
