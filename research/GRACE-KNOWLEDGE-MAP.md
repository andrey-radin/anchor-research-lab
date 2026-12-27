# Карта материалов о GRACE и разработке с ИИ

В [каталоге references](https://github.com/Osmosy/vector-grace/tree/d6354e9cd29c5b9732662526a793b28b0bac0fe7/references) на 14 декабря 2026 года 74 файла. Каждый указан один раз под исходным именем. Группировка по заголовкам помогает выбирать источники для [статей](CONTENT-PLAN.md). Подробно разобраны эссе «Два доказательства» и связанный с ним план за пределами каталога. Для остальных записей ещё предстоит сверить утверждения с оригиналами.

Согласно [NOTICE](https://github.com/Osmosy/vector-grace/blob/d6354e9/NOTICE.md), Osmosy собрал неофициальную подборку по публикациям Владимира Иванова. Для цитаты Иванова нужна его собственная публикация. При разборе исследования следует найти исходную работу, условия измерения и исследованную модель. Для наших результатов указываем ревизию ANCHOR и команды воспроизведения.

## 1. Требования и семантические якоря

Какая связь сохраняется, если функцию переименовали? От реестра переходим к инварианту, затем к навигации в разделе 2 и проверке в разделе 3.

- `grace-methodology-guide.md`
- `grace-evolution-and-deprecations.md`
- `requirement-anchors-and-invariants.md`
- `requirements-registry-rfc-culture.md`
- `sdd-myths-and-anchors.md`
- `spec-has-no-status-in-context.md`
- `semantic-invariants-soft-logic.md`
- `sft-code-training-and-module-contracts.md`
- `turboplanner-repos.md`

## 2. Поиск, память и стоимость контекста

Для одного требования сравним поиск идентификатора, обход графа и поиск по смыслу. При сжатии проверим, сохранились ли обязательные условия.

- `ai-large-codebase-navigation.md`
- `fastcontext-slm-explorer.md`
- `graphiti-temporal-memory.md`
- `grep-all-you-need.md`
- `llm-vector-storage.md`
- `pimenov-search-layers.md`
- `dsh-restorable-context.md`
- `managed-compaction.md`
- `markdown-docs-goal-drift.md`
- `html-docs-for-ai-agents.md`
- `mermaid-birdseye-ai-control.md`
- `review-bundle-for-frontier.md`

## 3. Наблюдения, тесты и независимая приёмка

В [эссе о двух доказательствах](https://github.com/Osmosy/vector-grace/blob/d6354e9/references/two-proofs-and-the-kernel.md) автор сравнивает чтение журнала ревьюером и повторный запуск проверки. Проверка может вернуть тот же ответ при других наблюдениях. Из этого следует вопрос к опыту с бронированием — сохранился ли факт конкуренции за место? [План семи проверок](https://github.com/Osmosy/vector-grace/blob/d6354e9/PLAN-grace8-kernel.md) добавлен [тем же коммитом](https://github.com/Osmosy/vector-grace/commit/9645e0d). Утверждения о реестре относятся к исследованной авторами версии `4b8385b`.

- `two-proofs-and-the-kernel.md`
- `grace-log-envelope.md`
- `grace-tests-as-logs-and-evidence.md`
- `ebt-evidence-based-testing.md`
- `diagnostics-over-tests-dirty-data.md`
- `building-to-the-test.md`
- `agent-tests-do-not-change-outcomes.md`
- `agentic-e2e-vs-scripted-tests.md`
- `anthropic-code-review-pipeline.md`
- `kun-chen-tdd-and-ground-truth.md`
- `tddev-acceptance-oracle-closed-loop.md`
- `tdflow-human-vs-llm-tests.md`
- `unit-test-only-reward-degradation.md`
- `verification-harder-than-generation.md`
- `kpi-inside-methodology.md`

## 4. Модели и математические гипотезы

Для каждого численного утверждения нужны определение метрики и способ измерения. Отдельно проверяем, можно ли переносить результат обучения модели на поиск по конкретному проекту.

- `deepseek-math-analysis.md`
- `hypothesis-superposition.md`
- `latent-reasoning-foundation.md`
- `perplexity-metric.md`
- `hidden-training-formats.md`
- `rl-objective-transducer-r4t.md`
- `rl-training-semantic-signals.md`
- `dspark-deepseek.md`
- `anthropization-trap.md`
- `reverse-engineering-hallucination.md`

## 5. Организация работы агентов

При сопоставлении с разделом 2 учитываем число участников, передачу состояния, набор инструментов и условия остановки.

- `dsh-algorithm-vs-prompt-agents.md`
- `dsh-cordis-self-modification.md`
- `dsh-field-report-browser-plugin.md`
- `dsh-future-no1-legacy-debt.md`
- `dsh-harness-coupling.md`
- `plugin-everything-deepseek.md`
- `super-session-vs-subagent-swarm.md`
- `ensemble-limits.md`
- `ensemble-vs-single-frontier.md`
- `claude-deepseek-pipeline.md`
- `duty-officer-control-loop.md`
- `prompt-engineering-gpt55-outcome-first.md`
- `stop-custom-agent-wrappers.md`

## 6. Проектирование и роль человека

Кто формулирует критерии до реализации и кто вправе изменить их после испытания? Ответ определяет независимость проверки из раздела 3.

- `agent-project-viability.md`
- `analytics-process-prototypes.md`
- `architecture-vs-quick-fix.md`
- `brainstorm-and-rubrics.md`
- `claude-prototype-pipeline.md`
- `development-2.0.md`
- `human-architect-for-a-day.md`
- `gartner-hr-it-2029.md`
- `professions-of-refuge.md`

## 7. Прикладные примеры и инструменты

Подбирать при наличии конкретной задачи переноса. Например, для интерфейса стоит проверить, как связать элемент дерева доступности с критерием приёмки.

- `ax-tree-rules.md`
- `comfyui-dit-artifact-cleanup.md`
- `finam-herman-guarded-agent.md`
- `free-frontier-qwen-max.md`
- `indra-ocr-cpu.md`
- `openpencil.md`
