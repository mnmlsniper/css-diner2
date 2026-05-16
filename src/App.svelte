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
  import MarkupViewer from './components/MarkupViewer.svelte'

  const i18n = { en, ru }

  // ── Theme ──────────────────────────────────────────────────────
  function getInitialTheme() {
    const stored = localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark') return stored
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  let theme = $state(getInitialTheme())

  $effect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  })

  function toggleTheme() {
    theme = theme === 'dark' ? 'light' : 'dark'
  }

  // ── i18n ───────────────────────────────────────────────────────
  let locale = $state('en')

  // ── Game state ─────────────────────────────────────────────────
  let currentLevelIndex = $state(loadCurrentLevel())
  let completedLevels = $state(loadCompletedLevels())
  let shakeEditor = $state(false)
  let won = $state(false)
  // Incrementing this clears the Editor input without remounting the component
  let editorResetKey = $state(0)
  // Cross-link hover index shared between GameBoard and MarkupViewer (-1 = none)
  let hoveredElementIndex = $state(-1)

  let t = $derived(i18n[locale])
  let level = $derived(levels[currentLevelIndex])
  let levelText = $derived(t.levels[currentLevelIndex])
  let boardEl = $state(null)

  function goToLevel(index) {
    if (index < 0 || index >= levels.length) return
    currentLevelIndex = index
    won = false
    editorResetKey++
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
        setTimeout(() => { goToLevel(currentLevelIndex + 1) }, 1000)
      }
    } else {
      triggerShakeEditor()
      result.matched.forEach(el => {
        el.classList.add('shake')
        el.addEventListener('animationend', () => el.classList.remove('shake'), { once: true })
      })
    }
  }

  function triggerShakeEditor() {
    shakeEditor = false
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
</script>

<div class="app">
  <div class="main-col">

    <!-- ① Navigation bar — classes kept exactly as tests expect -->
    <header class="level-header">
      <div class="level-nav">
        <button class="previous" onclick={() => goToLevel(currentLevelIndex - 1)}>&#8592;</button>
        <span class="level-text">Level {currentLevelIndex + 1} / {levels.length}</span>
        <button class="next" onclick={() => goToLevel(currentLevelIndex + 1)}>&#8594;</button>
      </div>
      <div class="header-actions">
        <div class="locale-switcher">
          <button class:active={locale === 'en'} onclick={() => { locale = 'en' }}>EN</button>
          <button class:active={locale === 'ru'} onclick={() => { locale = 'ru' }}>RU</button>
        </div>
        <button
          class="theme-toggle"
          onclick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >{theme === 'dark' ? '☀️' : '🌙'}</button>
        <button class="reset-progress" onclick={handleReset}>{t.ui.resetProgress}</button>
      </div>
    </header>

    <!-- ② Game board + lesson panel, or win screen when game complete -->
    {#if won && currentLevelIndex === levels.length - 1}
      <div class="table win-screen">
        <p class="win-title">{t.ui.winMessage}</p>
        <p class="win-sub">{t.ui.winSubtext}</p>
      </div>
    {:else}
      <!-- ② Top row: preview + markup side by side -->
      <div class="level-top">
        <div class="preview-card">
          <GameBoard
            markup={level.boardMarkup}
            selector={level.selector}
            bind:boardEl
            hoveredIndex={hoveredElementIndex}
            onhover={(idx) => hoveredElementIndex = idx}
          />
        </div>
        <MarkupViewer
          markup={level.boardMarkup}
          selector={level.selector}
          {t}
          hoveredIndex={hoveredElementIndex}
          onhover={(idx) => hoveredElementIndex = idx}
        />
      </div>

      <!-- ③ Lesson panel: single column, top-to-bottom -->
      <div class="lesson-panel">

        <!-- Theory card -->
        <section class="lesson-card">
          <header class="lesson-card__header">
            <span class="lesson-card__label">📖 {t.ui.theoryLabel}</span>
            <span class="lesson-card__sep">·</span>
            <span class="lesson-card__title">{levelText.selectorName}</span>
          </header>
          <p class="syntax">{@html level.syntax}</p>
          {#if levelText.help}
            <p class="help-text">{@html levelText.help}</p>
          {/if}
          {#if levelText.examples?.length}
            <ul class="examples">
              {#each levelText.examples as ex}
                <li>{@html ex}</li>
              {/each}
            </ul>
          {/if}
        </section>

        <!-- Task card: all inline, wraps on long text -->
        <section class="lesson-card lesson-card--task">
          <span class="lesson-card__label">🎯 {t.ui.taskLabel}</span>
          <span class="lesson-card__sep">·</span>
          <!-- .order class kept for Playwright test compatibility -->
          <p class="order">{levelText.doThis}</p>
        </section>

        <!-- Answer input -->
        <Editor
          placeholder={t.ui.enterSelector}
          enterLabel={t.ui.enterButton}
          shake={shakeEditor}
          resetKey={editorResetKey}
          onsubmit={handleSubmit}
        />

      </div>
    {/if}

  </div>

  <!-- Narrow level strip — required for navigation/persistence tests -->
  <LevelSidebar
    {levels}
    {currentLevelIndex}
    {completedLevels}
    {t}
    onselect={goToLevel}
  />
</div>
