<script>
  let { levels, currentLevelIndex, completedLevels, t, onselect } = $props()
</script>

<nav class="right-col">
  <div class="label">{t.ui.levelsLabel}</div>
  <div class="levels">
    {#each levels as _level, i}
      <!-- svelte-ignore a11y_invalid_attribute -->
      <a
        href="#"
        class:selected={i === currentLevelIndex}
        class:completed={completedLevels.has(i)}
        onclick={(e) => { e.preventDefault(); onselect(i) }}
      >
        <span class="level-num">{i + 1}</span>
      </a>
    {/each}
  </div>
</nav>
