<script>
  import { levels } from './lib/levels.js'
  import { validateSelector } from './lib/validateSelector.js'
  import {
    loadCurrentLevel,
    saveCurrentLevel,
    loadCompletedLevels,
    markLevelCompleted,
    resetProgress,
  } from './lib/progress.js'

  import en from './i18n/en.json'
  import ru from './i18n/ru.json'

  import GameBoard from './components/GameBoard.svelte'
  import Editor from './components/Editor.svelte'
  import LevelSidebar from './components/LevelSidebar.svelte'

  const i18n = { en, ru }

  // State
  let locale = $state('en')
  let currentLevelIndex = $state(loadCurrentLevel())
  let completedLevels = $state(loadCompletedLevels())
  let shakeEditor = $state(false)
  let won = $state(false)

  let t = $derived(i18n[locale])
  let level = $derived(levels[currentLevelIndex])
  let levelText = $derived(t.levels[currentLevelIndex])

  let boardEl = $state(null)

  function goToLevel(index) {
    if (index < 0 || index >= levels.length) return
    currentLevelIndex = index
    won = false
    saveCurrentLevel(index)
  }

  function handleSubmit(selector) {
    if (!selector.trim() || !boardEl) return

    const result = validateSelector(selector, boardEl, level.selector)

    if (result.correct) {
      markLevelCompleted(currentLevelIndex)
      completedLevels = loadCompletedLevels()
      won = true

      if (currentLevelIndex < levels.length - 1) {
        setTimeout(() => {
          goToLevel(currentLevelIndex + 1)
        }, 1000)
      }
    } else {
      // Shake editor always on wrong answer (fixes BUG-3)
      triggerShakeEditor()
      // Also shake matched elements on partial match
      if (result.matched.length > 0) {
        result.matched.forEach(el => {
          el.classList.add('shake')
          el.addEventListener('animationend', () => el.classList.remove('shake'), { once: true })
        })
      }
    }
  }

  function triggerShakeEditor() {
    shakeEditor = false
    // Force re-render then re-add class to replay animation
    requestAnimationFrame(() => {
      shakeEditor = true
      setTimeout(() => { shakeEditor = false }, 600)
    })
  }

  function handleReset() {
    resetProgress()
    completedLevels = new Set()
    goToLevel(0)
  }

  function handleNext() {
    goToLevel(currentLevelIndex + 1)
  }

  function handlePrev() {
    goToLevel(currentLevelIndex - 1)
  }
</script>

<div class="app">
  <div class="left-col">
    <div class="level-header">
      <div class="level-nav">
        <button class="previous" onclick={handlePrev}>&#8592;</button>
        <span class="level-text">Level {currentLevelIndex + 1}</span>
        <button class="next" onclick={handleNext}>&#8594;</button>
      </div>
    </div>

    <div class="order">{levelText.doThis}</div>

    {#if won && currentLevelIndex === levels.length - 1}
      <div class="table win-screen">
        <h1>{t.ui.winMessage}</h1>
        <p>{t.ui.winSubtext}</p>
      </div>
    {:else}
      <GameBoard
        markup={level.boardMarkup}
        selector={level.selector}
        bind:boardEl
      />
    {/if}

    <Editor
      placeholder={t.ui.enterSelector}
      enterLabel={t.ui.enterButton}
      shake={shakeEditor}
      onsubmit={handleSubmit}
    />

    <div class="help-box">
      <p class="syntax">{@html level.syntax}</p>
      <h2>{levelText.helpTitle}</h2>
      {#if levelText.selectorName}
        <h3>{levelText.selectorName}</h3>
      {/if}
      {#if levelText.help}
        <p>{@html levelText.help}</p>
      {/if}
      {#if levelText.examples?.length}
        <ul>
          {#each levelText.examples as ex}
            <li>{@html ex}</li>
          {/each}
        </ul>
      {/if}
    </div>
  </div>

  <LevelSidebar
    {levels}
    {currentLevelIndex}
    {completedLevels}
    {t}
    onselect={goToLevel}
    onreset={handleReset}
    {locale}
    onlocale={(l) => { locale = l }}
  />
</div>
