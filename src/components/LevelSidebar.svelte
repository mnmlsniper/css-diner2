<script>
  let { levels, currentLevelIndex, completedLevels, t, onselect, onreset, locale, onlocale } = $props()
</script>

<div class="right-col">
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
        <span class="level-name">{t.levels[i].selectorName}</span>
      </a>
    {/each}
  </div>

  <div class="sidebar-footer">
    <button class="reset-progress" onclick={onreset}>
      {t.ui.resetProgress}
    </button>
    <div class="locale-switcher">
      <button class:active={locale === 'en'} onclick={() => onlocale('en')}>EN</button>
      <button class:active={locale === 'ru'} onclick={() => onlocale('ru')}>RU</button>
    </div>
  </div>
</div>
