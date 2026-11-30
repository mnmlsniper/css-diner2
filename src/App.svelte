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
  let fullness = $derived(Math.round(completedLevels.size / levels.length * 100))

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
  <main class="main-col">

    <!-- ① Header: brand + navigation. Nav/level-text classes kept as tests expect -->
    <header class="level-header">
      <div class="brand">
        <h1 class="brand__title">mnml<span>.tech</span></h1>
        <div class="brand__sub"><span class="brand__jp">CSS ねこ食堂</span><span class="label">Selector Diner</span></div>
        <div class="brand__rule"></div>
      </div>
      <div class="header-actions">
        <div class="level-nav">
          <button class="previous" aria-label="Previous level" onclick={() => goToLevel(currentLevelIndex - 1)}>&#8249;</button>
          <span class="level-text">{t.ui.levelOf.replace('{n}', currentLevelIndex + 1).replace('{total}', levels.length)}</span>
          <button class="next" aria-label="Next level" onclick={() => goToLevel(currentLevelIndex + 1)}>&#8250;</button>
        </div>
        <div class="locale-switcher">
          <button class:active={locale === 'en'} onmousedown={(e) => e.preventDefault()} onclick={() => { locale = 'en' }}>EN</button>
          <button class:active={locale === 'ru'} onmousedown={(e) => e.preventDefault()} onclick={() => { locale = 'ru' }}>RU</button>
        </div>
        <button class="reset-progress" onclick={handleReset}>{t.ui.resetProgress}</button>
      </div>
    </header>

    <!-- ② Task, board and code panels, or win screen when game complete -->
    {#if won && currentLevelIndex === levels.length - 1}
      <div class="table win-screen">
        <p class="win-title">{t.ui.winMessage}</p>
        <p class="win-sub">{t.ui.winSubtext}</p>
      </div>
    {:else}
      <section class="task">
        <span class="label">{t.ui.taskLabel}</span>
        <!-- .order class kept for Playwright test compatibility -->
        <h2 class="order">{levelText.doThis}</h2>
      </section>

      <div class="preview-card">
        <GameBoard
          markup={level.boardMarkup}
          selector={level.selector}
          bind:boardEl
          hoveredIndex={hoveredElementIndex}
          onhover={(idx) => hoveredElementIndex = idx}
        />
      </div>

      <div class="panels">
        <Editor
          placeholder={t.ui.enterSelector}
          enterLabel={t.ui.enterButton}
          label={t.ui.editorLabel}
          comment={t.ui.editorComment}
          intro={currentLevelIndex === 0 ? t.ui.firstLevelHint : ''}
          shake={shakeEditor}
          resetKey={editorResetKey}
          onsubmit={handleSubmit}
        />
        <MarkupViewer
          markup={level.boardMarkup}
          selector={level.selector}
          {t}
          hoveredIndex={hoveredElementIndex}
          onhover={(idx) => hoveredElementIndex = idx}
        />
      </div>
    {/if}

  </main>

  <aside class="side">
    <!-- Progress as a "fullness" gauge: the cat gets rounder as you go -->
    <section>
      <div class="label">{t.ui.progressLabel}</div>
      <div class="gauge"><span class="gauge__fill" style="width:{fullness}%"></span></div>
      <div class="gauge__row"><span>{fullness}%</span><span>{completedLevels.size} / {levels.length}</span></div>
      <div class="mini-cats" aria-hidden="true">
        <i class="mini-cat mini-cat--s"></i><span>→</span><i class="mini-cat mini-cat--m"></i><span>→</span><i class="mini-cat mini-cat--l"></i>
      </div>
    </section>

    <!-- Level grid — required for navigation/persistence tests -->
    <LevelSidebar
      {levels}
      {currentLevelIndex}
      {completedLevels}
      {t}
      onselect={goToLevel}
    />

    <!-- Theory card -->
    <section class="lesson-card">
      <span class="lesson-card__label">{t.ui.theoryLabel}</span>
      <span class="lesson-card__title">{levelText.selectorName}</span>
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
  </aside>
</div>
