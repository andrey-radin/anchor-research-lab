/*
 * Handoff Graph v2 (S2) · ANCHOR Research Lab
 *
 * Общий локальный модуль для главной, библиотеки и архитектуры.
 * Данные фиксированы по спецификации research/GRAPH-DESIGN.md:
 * ANCHOR 0.5.0, ревизия b5f389424a3e53576fc9d9388ef1e8fa6f40e991.
 * Без сборщика, сторонних библиотек и сетевых запросов.
 *
 * Разметка страницы передаёт имя представления:
 *   <div data-handoff-view="home"></div>
 * Краткий статический маршрут лежит в HTML рядом и удаляется только после
 * успешной инициализации. При ошибке данных он остаётся, а рядом появляется
 * сообщение «Не удалось проверить данные графа».
 */
(function (global) {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var EXAMPLE = 'architecture.html#handoff-impact';
  var ROOT_ID = 'REQ-CORE-007';

  function source(path, locator) {
    return { path: path, locator: locator, url: null, example: EXAMPLE };
  }

  var DATA = {
    version: '0.5.0',
    revision: 'b5f389424a3e53576fc9d9388ef1e8fa6f40e991',
    nodes: [
      {
        id: 'REQ-CORE-007',
        kind: 'req',
        label: 'Требование',
        description: 'Агенту нужен актуальный контекст из заголовков модулей.',
        version: '0.5.0',
        source: source('anchor/codes.xml', '79–81')
      },
      {
        id: 'SPEC-HANDOFF-001',
        kind: 'spec',
        label: 'Спецификация Handoff',
        description: 'При возобновлении работы показать изменения проекта, доказательств или ревью с момента сохранения.',
        version: '0.5.0',
        source: source('anchor/codes.xml', '94–96')
      },
      {
        id: 'INV-HANDOFF-001',
        kind: 'invariant',
        label: 'Инвариант',
        description: 'Сверить сохранённые входные данные и доказательства перед показом актуальных ссылок.',
        version: '0.5.0',
        source: source('anchor7/handoff.py', '2')
      },
      {
        id: 'module:handoff',
        kind: 'module',
        label: 'Модуль handoff.py',
        description: 'Здесь объявлен инвариант Handoff.',
        version: '0.5.0',
        source: source('anchor7/handoff.py', 'заголовок модуля')
      },
      {
        id: 'EXP-HANDOFF-001',
        kind: 'expectation',
        label: 'Критерий',
        description: 'Другой процесс читает следующий шаг и ссылки на код, обнаруживает изменения и сохраняет входы приёмки.',
        version: '0.5.0',
        source: source('anchor/expectations.xml', '63–66')
      },
      {
        id: 'evidence:EXP-HANDOFF-001',
        kind: 'evidence',
        label: 'Запись доказательства',
        description: 'В событии `handoff.resumed` записаны `current=false` и `changes=["candidate"]`.',
        version: '0.5.0',
        source: source('anchor/evidence.jsonl', 'seq=150')
      }
    ],
    edges: [
      {
        from: 'REQ-CORE-007',
        kind: 'parent',
        to: 'SPEC-HANDOFF-001',
        direction: 'forward',
        evidence: 'anchor/codes.xml · parent у SPEC'
      },
      {
        from: 'SPEC-HANDOFF-001',
        kind: 'expects',
        to: 'EXP-HANDOFF-001',
        direction: 'forward',
        evidence: 'anchor/expectations.xml · requirement'
      },
      {
        from: 'SPEC-HANDOFF-001',
        kind: 'covered_by',
        to: 'INV-HANDOFF-001',
        direction: 'forward',
        evidence: 'anchor7/handoff.py · requirement'
      },
      {
        from: 'module:handoff',
        kind: 'contains',
        to: 'INV-HANDOFF-001',
        direction: 'forward',
        evidence: 'anchor7/handoff.py · вложенность в заголовке'
      },
      {
        from: 'INV-HANDOFF-001',
        kind: 'checks',
        to: 'EXP-HANDOFF-001',
        direction: 'forward',
        evidence: 'anchor7/handoff.py · checks'
      },
      {
        from: 'EXP-HANDOFF-001',
        kind: 'proved_by',
        to: 'evidence:EXP-HANDOFF-001',
        direction: 'forward',
        evidence: 'anchor/evidence.jsonl · expectation записи 150'
      }
    ],
    notes: [
      {
        id: 'site:test-handoff',
        kind: 'test',
        label: 'Тест найден поиском',
        description: 'Тест найден поиском по `EXP-HANDOFF-001`: `tests/test_handoff.py`, `test_resume_in_another_process_and_detect_drift`, строки 50–51. В экспорте нет вершин тестов. Совпадение строки само по себе не доказывает проверку.',
        source: source('tests/test_handoff.py', 'test_resume_in_another_process_and_detect_drift · 50–51'),
        version: '0.5.0',
        relatedId: 'EXP-HANDOFF-001'
      },
      {
        id: 'site:review-handoff',
        kind: 'review',
        label: 'Вопрос для ревью',
        description: 'Редакционный вопрос к записи 150. Решение рецензента в срезе отсутствует.',
        source: source('anchor/evidence.jsonl', 'seq=150'),
        version: '0.5.0',
        relatedId: 'evidence:EXP-HANDOFF-001'
      }
    ],
    views: {
      home: {
        nodeIds: [
          'REQ-CORE-007',
          'SPEC-HANDOFF-001',
          'INV-HANDOFF-001',
          'module:handoff',
          'EXP-HANDOFF-001',
          'evidence:EXP-HANDOFF-001'
        ],
        initialId: 'SPEC-HANDOFF-001',
        noteIds: ['site:test-handoff', 'site:review-handoff']
      },
      library: {
        nodeIds: [
          'SPEC-HANDOFF-001',
          'INV-HANDOFF-001',
          'EXP-HANDOFF-001',
          'evidence:EXP-HANDOFF-001'
        ],
        initialId: 'SPEC-HANDOFF-001',
        noteIds: []
      },
      architecture: {
        nodeIds: ['SPEC-HANDOFF-001', 'INV-HANDOFF-001', 'module:handoff'],
        initialId: 'SPEC-HANDOFF-001',
        noteIds: []
      }
    }
  };

  var EDGE_VERBS = {
    parent: 'родитель спецификации',
    expects: 'задаёт критерий',
    covered_by: 'покрыта инвариантом',
    contains: 'содержит инвариант',
    checks: 'ссылается на критерий проверки',
    proved_by: 'имеет запись'
  };

  // Раскладка только для широкого режима. Это не ключи данных, а позиции
  // кнопок в порядке чтения: [строка, колонка, охват колонок].
  var LAYOUTS = {
    home: [
      [1, 1], [1, 2],
      [2, 1], [2, 2],
      [3, 1], [3, 2],
      [4, 1], [4, 2]
    ],
    library: [
      [1, 1, 2],
      [2, 1], [2, 2],
      [3, 1, 2]
    ],
    architecture: [
      [1, 1], [1, 2], [1, 3]
    ]
  };

  function deepFreeze(value) {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.freeze(value);
      Object.keys(value).forEach(function (key) {
        deepFreeze(value[key]);
      });
    }
    return value;
  }
  deepFreeze(DATA);

  function checkSource(src, label, errors) {
    if (!src || typeof src !== 'object') {
      errors.push(label);
      return;
    }
    ['path', 'locator', 'example'].forEach(function (key) {
      if (typeof src[key] !== 'string' || !src[key]) errors.push(label + ' ' + key);
    });
    if (!Object.prototype.hasOwnProperty.call(src, 'url')) errors.push(label + ' url');
    else if (src.url !== null && typeof src.url !== 'string') errors.push(label + ' url type');
  }

  function validate(graph) {
    var errors = [];
    if (!graph || typeof graph !== 'object') return ['graph'];
    if (graph.version !== DATA.version) errors.push('version');
    if (graph.revision !== DATA.revision) errors.push('revision');
    if (!Array.isArray(graph.nodes)) errors.push('nodes');
    if (!Array.isArray(graph.notes)) errors.push('notes');
    if (!Array.isArray(graph.edges)) errors.push('edges');
    var nodes = Array.isArray(graph.nodes) ? graph.nodes : [];
    var notes = Array.isArray(graph.notes) ? graph.notes : [];
    var edges = Array.isArray(graph.edges) ? graph.edges : [];
    var nodeIds = Object.create(null);
    var noteIds = Object.create(null);
    var allIds = Object.create(null);

    nodes.forEach(function (node) {
      if (!node || typeof node.id !== 'string' || !node.id) {
        errors.push('node id');
        return;
      }
      if (allIds[node.id]) errors.push('duplicate id ' + node.id);
      allIds[node.id] = true;
      nodeIds[node.id] = true;
      ['kind', 'label', 'description', 'version'].forEach(function (key) {
        if (typeof node[key] !== 'string' || !node[key]) errors.push('node ' + key + ' ' + node.id);
      });
      if (node.version !== graph.version) errors.push('node version ' + node.id);
      checkSource(node.source, 'node source ' + node.id, errors);
    });

    notes.forEach(function (note) {
      if (!note || typeof note.id !== 'string' || !note.id) {
        errors.push('note id');
        return;
      }
      if (allIds[note.id]) errors.push('duplicate id ' + note.id);
      allIds[note.id] = true;
      noteIds[note.id] = true;
      ['kind', 'label', 'description', 'version', 'relatedId'].forEach(function (key) {
        if (typeof note[key] !== 'string' || !note[key]) errors.push('note ' + key + ' ' + note.id);
      });
      if (note.version !== graph.version) errors.push('note version ' + note.id);
      if (!nodeIds[note.relatedId]) errors.push('note relatedId ' + note.id);
      checkSource(note.source, 'note source ' + note.id, errors);
    });

    var keys = Object.create(null);
    edges.forEach(function (edge) {
      if (!edge || !nodeIds[edge.from] || !nodeIds[edge.to]) {
        errors.push('edge endpoint');
        return;
      }
      if (edge.from === edge.to) errors.push('edge self ' + edge.from);
      var key = edge.from + '\u0000' + edge.kind + '\u0000' + edge.to;
      if (keys[key]) errors.push('duplicate edge ' + edge.kind);
      keys[key] = true;
      if (edge.direction !== 'forward') errors.push('edge direction ' + edge.kind);
      if (!EDGE_VERBS[edge.kind]) errors.push('edge kind ' + edge.kind);
      if (typeof edge.evidence !== 'string' || !edge.evidence) errors.push('edge evidence ' + edge.kind);
    });

    var views = graph.views && typeof graph.views === 'object' ? graph.views : {};
    Object.keys(views).forEach(function (name) {
      var view = views[name];
      if (!view || !Array.isArray(view.nodeIds) || !view.nodeIds.length) {
        errors.push('view ' + name);
        return;
      }
      var seen = Object.create(null);
      view.nodeIds.forEach(function (id) {
        if (!nodeIds[id]) errors.push('view node ' + name + ' ' + id);
        if (seen[id]) errors.push('view duplicate ' + name + ' ' + id);
        seen[id] = true;
      });
      if (!seen[view.initialId]) errors.push('view initial ' + name);
      (view.noteIds || []).forEach(function (id) {
        if (!noteIds[id]) errors.push('view note ' + name + ' ' + id);
      });
    });

    return errors;
  }

  function create(tag, attrs) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var value = attrs[key];
        if (value === null || value === undefined || value === false) return;
        node.setAttribute(key, value === true ? '' : String(value));
      });
    }
    return node;
  }

  function svgCreate(tag, attrs) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        node.setAttribute(key, String(attrs[key]));
      });
    }
    return node;
  }

  function appendText(parent, text) {
    String(text).split('`').forEach(function (part, index) {
      if (!part) return;
      if (index % 2) {
        var code = document.createElement('code');
        code.textContent = part;
        parent.appendChild(code);
      } else {
        parent.appendChild(document.createTextNode(part));
      }
    });
  }

  function textElement(tag, text, attrs) {
    var node = create(tag, attrs);
    appendText(node, text);
    return node;
  }

  function showError(root) {
    if (root.querySelector('.hg-error')) return;
    var message = create('p', { class: 'hg-error', role: 'alert' });
    message.textContent = 'Не удалось проверить данные графа';
    root.insertBefore(message, root.firstChild);
  }

  function render(root, options) {
    options = options || {};
    if (!root || root.getAttribute('data-handoff-ready') === 'true') return null;
    var viewName = root.getAttribute('data-handoff-view');
    var graph = options.graph || DATA;
    var registry = global.HANDOFF_GRAPH_EXTRAS;
    // Реестр можно задать по имени представления или плоско по ID узлов.
    var extras = options.extras ||
      (registry && (registry[viewName] || registry)) || null;
    var errors = validate(graph);
    if (!errors.length && !(graph.views && graph.views[viewName])) errors.push('view ' + viewName);
    if (errors.length) {
      if (global.console && global.console.error) {
        global.console.error('Handoff graph data:', errors.join('; '));
      }
      showError(root);
      return null;
    }
    var instance;
    try {
      instance = build(root, graph, viewName, graph.views[viewName], extras);
    } catch (error) {
      if (global.console && global.console.error) global.console.error('Handoff graph render:', error);
      showError(root);
      return null;
    }
    root.setAttribute('data-handoff-ready', 'true');
    var figure = root.closest ? root.closest('figure') : null;
    var staticBlock = figure && figure.querySelector('[data-handoff-static]');
    if (staticBlock && staticBlock.parentNode) staticBlock.parentNode.removeChild(staticBlock);
    return instance;
  }

  var instanceCount = 0;

  function build(root, graph, viewName, view, extras) {
    var uid = 'hg-instance-' + (++instanceCount);
    var panelId = uid + '-panel';
    var headingId = uid + '-heading';
    var nodeMap = new Map();
    var noteMap = new Map();
    graph.nodes.forEach(function (node) { nodeMap.set(node.id, node); });
    graph.notes.forEach(function (note) { noteMap.set(note.id, note); });

    var visibleSet = new Set(view.nodeIds);
    var items = view.nodeIds.map(function (id) { return { id: id, note: false }; });
    (view.noteIds || []).forEach(function (noteId) {
      var note = noteMap.get(noteId);
      if (!note) return;
      var at = -1;
      items.forEach(function (item, index) {
        if (item.id === note.relatedId) at = index;
      });
      if (at >= 0) items.splice(at + 1, 0, { id: noteId, note: true });
      else items.push({ id: noteId, note: true });
    });

    var wrap = create('div', { class: 'hg' });
    var group = create('div', { class: 'hg-group', role: 'group', 'aria-labelledby': headingId });
    var heading = create('h2', { class: 'hg-heading', id: headingId });
    heading.textContent = 'Путь Handoff';
    var stage = create('div', { class: 'hg-stage', 'data-view': viewName });
    var svg = svgCreate('svg', { class: 'hg-edges', 'aria-hidden': 'true', focusable: 'false' });
    var list = create('ul', { class: 'hg-list', role: 'list' });
    stage.appendChild(svg);
    stage.appendChild(list);
    group.appendChild(heading);
    group.appendChild(stage);

    var status = create('p', { class: 'hg-status', role: 'status', 'aria-atomic': 'true', id: uid + '-status' });

    var panel = create('section', { class: 'hg-panel', id: panelId, 'aria-labelledby': panelId + '-title' });
    var panelTitle = create('h3', { id: panelId + '-title' });
    var panelIdLine = create('p', { class: 'hg-id' });
    var panelDesc = create('p', { class: 'hg-desc' });
    var sourceBlock = create('dl', { class: 'hg-source' });
    var limit = create('p', { class: 'hg-limit' });
    var limitLabel = create('b');
    limitLabel.textContent = 'Ограничение. ';
    limit.appendChild(limitLabel);
    limit.appendChild(document.createTextNode(
      'Срез получен фильтром handoff по концам рёбер; полнота зависимостей не гарантирована. Отсутствие URL не означает отсутствия ребра.'
    ));

    function subsection(title) {
      var node = create('h4');
      node.textContent = title;
      return node;
    }

    var pathHeading = subsection('Путь');
    var pathList = create('ol', { class: 'hg-path' });
    var secondPath = create('p', { class: 'hg-second-path' });
    secondPath.hidden = true;
    var inHeading = subsection('Входящие связи · в этом представлении');
    var inList = create('ul', { class: 'hg-links hg-incoming' });
    var outHeading = subsection('Исходящие связи · в этом представлении');
    var outList = create('ul', { class: 'hg-links hg-outgoing' });
    var checkBlock = create('div', { class: 'hg-check' });
    checkBlock.hidden = true;
    var extraBlock = create('div', { class: 'hg-extra' });
    extraBlock.hidden = true;

    [panelTitle, panelIdLine, panelDesc, sourceBlock, limit, pathHeading, pathList,
      secondPath, inHeading, inList, outHeading, outList, checkBlock, extraBlock
    ].forEach(function (element) { panel.appendChild(element); });

    wrap.appendChild(group);
    wrap.appendChild(status);
    wrap.appendChild(panel);
    root.appendChild(wrap);

    var buttons = new Map();
    items.forEach(function (item, index) {
      var node = item.note ? noteMap.get(item.id) : nodeMap.get(item.id);
      var li = create('li', { class: 'hg-item' + (item.note ? ' hg-item-note' : '') });
      var button = create('button', {
        type: 'button',
        class: 'hg-node' + (item.note ? ' hg-node-note' : ''),
        id: uid + '-node-' + index,
        'aria-pressed': 'false',
        'aria-controls': panelId
      });
      button.setAttribute('data-node-id', item.id);
      var label = create('span', { class: 'hg-label' });
      label.textContent = node.label;
      var idText = create('span', { class: 'hg-node-id' });
      idText.textContent = node.id;
      button.appendChild(label);
      button.appendChild(idText);
      if (item.note) {
        var tag = create('span', { class: 'hg-note-tag' });
        tag.textContent = 'Вне экспорта';
        button.appendChild(tag);
      }
      var step = create('span', { class: 'hg-step', 'aria-hidden': 'true' });
      button.appendChild(step);
      li.appendChild(button);
      list.appendChild(li);
      buttons.set(item.id, button);
      button.addEventListener('click', function () { select(item.id); });
    });

    var selectedId = view.initialId;
    var state = { steps: [], pathEdges: new Set(), neighbors: new Set(), reverse: null };
    var media = global.matchMedia ? global.matchMedia('(max-width: 900px)') : null;

    function nodeFor(id) {
      return nodeMap.get(id) || noteMap.get(id);
    }

    function edgeKey(edge) {
      return edge.from + '\u0000' + edge.kind + '\u0000' + edge.to;
    }

    function edgeBetween(from, to) {
      for (var i = 0; i < graph.edges.length; i++) {
        var edge = graph.edges[i];
        if (edge.from === from && edge.to === to) return edge;
      }
      return null;
    }

    function shortestPath(target) {
      if (target === ROOT_ID) return [ROOT_ID];
      var queue = [ROOT_ID];
      var previous = new Map();
      previous.set(ROOT_ID, null);
      while (queue.length) {
        var current = queue.shift();
        for (var i = 0; i < graph.edges.length; i++) {
          var edge = graph.edges[i];
          if (edge.from !== current || previous.has(edge.to)) continue;
          previous.set(edge.to, current);
          if (edge.to === target) {
            var path = [];
            var cursor = target;
            while (cursor) {
              path.unshift(cursor);
              cursor = previous.get(cursor);
            }
            return path;
          }
          queue.push(edge.to);
        }
      }
      return null;
    }

    function shorten(path) {
      if (!path) return [];
      var start = 0;
      while (start < path.length && !visibleSet.has(path[start])) start++;
      return path.slice(start);
    }

    function pathFor(id) {
      if (noteMap.has(id)) {
        var note = noteMap.get(id);
        return {
          steps: shorten(shortestPath(note.relatedId)),
          breakAfter: id === 'site:test-handoff',
          reverse: null
        };
      }
      if (id === 'module:handoff') {
        return {
          steps: shorten(shortestPath('INV-HANDOFF-001')),
          breakAfter: false,
          reverse: edgeBetween('module:handoff', 'INV-HANDOFF-001')
        };
      }
      return { steps: shorten(shortestPath(id)), breakAfter: false, reverse: null };
    }

    function secondPathFor(id) {
      if (id !== 'EXP-HANDOFF-001') return null;
      var chain = [ROOT_ID, 'SPEC-HANDOFF-001', 'INV-HANDOFF-001', 'EXP-HANDOFF-001'];
      for (var i = 1; i < chain.length; i++) {
        if (!edgeBetween(chain[i - 1], chain[i])) return null;
      }
      var steps = shorten(chain);
      return steps.length > 1 ? steps : null;
    }

    function pathEdgeSet(steps) {
      var set = new Set();
      for (var i = 1; i < steps.length; i++) {
        var edge = edgeBetween(steps[i - 1], steps[i]);
        if (edge) set.add(edgeKey(edge));
      }
      return set;
    }

    function neighborSet(id) {
      var set = new Set();
      graph.edges.forEach(function (edge) {
        if (edge.from === id) set.add(edge.to);
        else if (edge.to === id) set.add(edge.from);
      });
      return set;
    }

    function announce(node) {
      var text;
      if (node.id === 'module:handoff') text = 'Модуль handoff.py выбран. Обратный шаг по contains.';
      else if (node.id === 'site:test-handoff') text = 'Выбран тест site:test-handoff. Связи с тестом в экспорте нет.';
      else if (node.id === 'site:review-handoff') text = 'Выбран вопрос для ревью. Решение рецензента в срезе отсутствует.';
      else text = 'Выбрано: ' + node.label + ', ' + node.id + '.';
      status.textContent = text;
    }

    function renderSource(node) {
      sourceBlock.replaceChildren();
      function pair(term, value) {
        var dt = create('dt');
        dt.textContent = term;
        var dd = create('dd');
        if (value instanceof Node) dd.appendChild(value);
        else dd.textContent = value;
        sourceBlock.appendChild(dt);
        sourceBlock.appendChild(dd);
      }
      var location = create('span');
      var pathCode = create('code');
      pathCode.textContent = node.source.path;
      location.appendChild(pathCode);
      location.appendChild(document.createTextNode(' · ' + node.source.locator));
      pair('Источник', location);
      pair('Версия', node.version);
      var revision = create('span');
      var shortSha = create('code');
      shortSha.textContent = graph.revision.slice(0, 7);
      revision.appendChild(shortSha);
      revision.appendChild(document.createTextNode(' · полный SHA '));
      var fullSha = create('code');
      fullSha.textContent = graph.revision;
      revision.appendChild(fullSha);
      pair('Ревизия', revision);
      if (typeof node.source.url === 'string' && node.source.url) {
        var url = create('a', { href: node.source.url, rel: 'noopener' });
        url.textContent = 'Код этой ревизии';
        pair('Публичный код', url);
      } else {
        pair('Публичный код', 'Публичная ссылка на код не подтверждена');
      }
      var example = create('a', { href: node.source.example });
      example.textContent = 'Разбор Handoff';
      pair('Материал', example);
    }

    function renderPath(selection) {
      pathList.replaceChildren();
      selection.steps.forEach(function (id, index) {
        var item = nodeFor(id);
        var li = create('li');
        if (index === selection.steps.length - 1) li.className = 'is-path-end';
        if (!visibleSet.has(id)) li.className += ' is-offscreen';
        var label = create('b');
        label.textContent = item ? item.label : id;
        li.appendChild(label);
        li.appendChild(document.createTextNode(' · '));
        var code = create('code');
        code.textContent = id;
        li.appendChild(code);
        if (index > 0) {
          var edge = edgeBetween(selection.steps[index - 1], id);
          if (edge) {
            var small = create('small');
            small.textContent = 'после связи ' + edge.kind;
            li.appendChild(small);
          }
        }
        pathList.appendChild(li);
      });
      if (selection.reverse) {
        var reverseItem = create('li', { class: 'hg-reverse-step' });
        var reverseLabel = create('b');
        reverseLabel.textContent = 'Обратный шаг · ';
        reverseItem.appendChild(reverseLabel);
        reverseItem.appendChild(document.createTextNode(
          'От инварианта к модулю против направления contains. Основание: ' + selection.reverse.evidence + '.'
        ));
        pathList.appendChild(reverseItem);
      }
      if (selection.breakAfter) {
        var breakItem = create('li', { class: 'hg-break-step' });
        var breakLabel = create('b');
        breakLabel.textContent = 'Нет связи · ';
        breakItem.appendChild(breakLabel);
        breakItem.appendChild(document.createTextNode('Связи с тестом в экспорте нет.'));
        pathList.appendChild(breakItem);
      }
      var second = secondPathFor(selectedId);
      if (second) {
        secondPath.hidden = false;
        secondPath.textContent = 'Второй путь к критерию: ' + second.join(' затем ') +
          ' по связям covered_by и checks.';
      } else {
        secondPath.hidden = true;
        secondPath.textContent = '';
      }
    }

    function renderLinks() {
      inList.replaceChildren();
      outList.replaceChildren();
      var incoming = graph.edges.filter(function (edge) {
        return edge.to === selectedId && visibleSet.has(edge.from) && visibleSet.has(edge.to);
      });
      var outgoing = graph.edges.filter(function (edge) {
        return edge.from === selectedId && visibleSet.has(edge.from) && visibleSet.has(edge.to);
      });
      function fill(target, edges, emptyText) {
        if (!edges.length) {
          var empty = create('li');
          empty.textContent = emptyText;
          target.appendChild(empty);
          return;
        }
        edges.forEach(function (edge) {
          var li = create('li');
          var verb = create('b');
          verb.textContent = EDGE_VERBS[edge.kind];
          li.appendChild(verb);
          li.appendChild(document.createTextNode(' · '));
          var kind = create('code');
          kind.textContent = edge.kind;
          li.appendChild(kind);
          li.appendChild(document.createTextNode(' · от ' + edge.from + ' к ' + edge.to));
          if (edge.kind === 'contains' && selectedId === 'module:handoff') {
            var reverse = create('span', { class: 'hg-reverse-note' });
            reverse.textContent = ' · Обратный шаг: от инварианта к модулю против направления contains';
            li.appendChild(reverse);
          }
          var basis = create('span', { class: 'hg-basis' });
          basis.textContent = ' · основание: ' + edge.evidence;
          li.appendChild(basis);
          target.appendChild(li);
        });
      }
      fill(inList, incoming, 'Входящих связей в этом представлении нет.');
      fill(outList, outgoing, 'Исходящих связей в этом представлении нет.');
    }

    function renderCheck() {
      checkBlock.replaceChildren();
      var isNote = noteMap.has(selectedId);
      checkBlock.hidden = !isNote;
      inHeading.hidden = isNote;
      inList.hidden = isNote;
      outHeading.hidden = isNote;
      outList.hidden = isNote;
      if (!isNote) return;

      if (selectedId === 'site:test-handoff') {
        checkBlock.appendChild(subsection('Как проверить тест'));
        checkBlock.appendChild(textElement('p',
          'В экспорте нет вершин тестов. Поиск по критерию и чтение теста:'));
        var steps = create('ol');
        var first = create('li');
        var grep = create('code');
        grep.textContent = 'git grep -n EXP-HANDOFF-001 -- tests';
        first.appendChild(grep);
        steps.appendChild(first);
        var second = create('li');
        second.appendChild(document.createTextNode('Открыть '));
        var file = create('code');
        file.textContent = 'tests/test_handoff.py';
        second.appendChild(file);
        second.appendChild(document.createTextNode(', тест '));
        var testName = create('code');
        testName.textContent = 'test_resume_in_another_process_and_detect_drift';
        second.appendChild(testName);
        second.appendChild(document.createTextNode(', строки 50–51.'));
        steps.appendChild(second);
        var third = create('li');
        var unittest = create('code');
        unittest.textContent = 'python -m unittest discover -s tests -p test_handoff.py';
        third.appendChild(unittest);
        steps.appendChild(third);
        checkBlock.appendChild(steps);
        checkBlock.appendChild(textElement('p',
          'Совпадение строки само по себе не доказывает, что тест проверяет именно это. Нужно прочитать тест.'));
      } else if (selectedId === 'site:review-handoff') {
        checkBlock.appendChild(subsection('Вопрос для ревью'));
        checkBlock.appendChild(textElement('p',
          '«Какие изменения обнаружил этот запуск? Проверяет ли он также изменение доказательств?»'));
        checkBlock.appendChild(textElement('p', 'Решение рецензента в срезе отсутствует.'));
        checkBlock.appendChild(textElement('p',
          'Основание вопроса: запись seq=150 в anchor/evidence.jsonl.'));
      }
    }

    function renderExtras() {
      extraBlock.replaceChildren();
      var extra = extras && extras[selectedId];
      if (!extra) {
        extraBlock.hidden = true;
        return;
      }
      extraBlock.hidden = false;
      extraBlock.appendChild(subsection('Материалы'));
      if (extra.definition) {
        extraBlock.appendChild(textElement('p', extra.definition, { class: 'hg-definition' }));
      }
      if (extra.event) {
        var event = create('p', { class: 'hg-event' });
        event.appendChild(document.createTextNode('Событие '));
        var eventCode = create('code');
        eventCode.textContent = extra.event;
        event.appendChild(eventCode);
        event.appendChild(document.createTextNode(
          ' записано в этой записи журнала. Это событие, а не отдельный узел графа.'
        ));
        extraBlock.appendChild(event);
      }
      if (extra.code) {
        var details = create('details', { class: 'hg-code' });
        var summary = create('summary');
        summary.textContent = extra.code.label;
        var pre = create('pre');
        var code = create('code');
        code.textContent = extra.code.text;
        pre.appendChild(code);
        details.appendChild(summary);
        details.appendChild(pre);
        extraBlock.appendChild(details);
      }
      if (extra.links && extra.links.length) {
        var links = create('ul');
        extra.links.forEach(function (link) {
          var li = create('li');
          var anchor = create('a', { href: link.href });
          anchor.textContent = link.kind + ' · ' + link.text;
          li.appendChild(anchor);
          links.appendChild(li);
        });
        extraBlock.appendChild(links);
      }
    }

    function updatePanel(node, selection) {
      panelTitle.textContent = node.label;
      panelIdLine.textContent = node.id;
      panelDesc.replaceChildren();
      appendText(panelDesc, node.description);
      renderSource(node);
      renderPath(selection);
      renderLinks();
      renderCheck();
      renderExtras();
    }

    function applyState(announceChange) {
      var node = nodeFor(selectedId);
      var selection = pathFor(selectedId);
      var pathSet = new Set(selection.steps);
      if (selection.reverse) pathSet.add('module:handoff');
      state.steps = selection.steps;
      state.pathEdges = pathEdgeSet(selection.steps);
      if (selection.reverse) state.pathEdges.add(edgeKey(selection.reverse));
      state.neighbors = neighborSet(selectedId);
      state.reverse = selection.reverse;

      buttons.forEach(function (button, id) {
        var pressed = id === selectedId;
        button.setAttribute('aria-pressed', pressed ? 'true' : 'false');
        button.classList.toggle('is-selected', pressed);
        button.classList.toggle('is-neighbor', state.neighbors.has(id));
        button.classList.toggle('is-path', pathSet.has(id));
        button.classList.toggle('is-reverse', !!(selection.reverse && id === 'module:handoff'));
        var step = button.querySelector('.hg-step');
        if (step) {
          var index = selection.steps.indexOf(id);
          if (index >= 0) step.textContent = String(index + 1);
          else if (selection.reverse && id === 'module:handoff') step.textContent = String(selection.steps.length + 1);
          else step.textContent = '';
        }
      });

      updatePanel(node, selection);
      drawEdges();
      if (announceChange) announce(node);
    }

    function select(id) {
      if (id === selectedId) return;
      selectedId = id;
      applyState(true);
    }

    function verticalNow() {
      return (media && media.matches) || stage.clientWidth < 540;
    }

    function applyLayout(vertical) {
      var columns = vertical ? 'minmax(0, 1fr)' :
        (viewName === 'architecture' ? 'repeat(3, minmax(0, 1fr))' : 'repeat(2, minmax(0, 1fr))');
      list.style.gridTemplateColumns = columns;
      var layout = LAYOUTS[viewName] || [];
      Array.prototype.forEach.call(list.children, function (item, index) {
        var position = layout[index];
        if (vertical || !position) {
          item.style.gridRow = '';
          item.style.gridColumn = '';
        } else {
          item.style.gridRow = String(position[0]);
          item.style.gridColumn = position[2] ?
            position[1] + ' / span ' + position[2] : String(position[1]);
        }
      });
    }

    function boundary(fromRect, toRect) {
      var cx = fromRect.left + fromRect.width / 2;
      var cy = fromRect.top + fromRect.height / 2;
      var tx = toRect.left + toRect.width / 2;
      var ty = toRect.top + toRect.height / 2;
      var dx = tx - cx;
      var dy = ty - cy;
      if (!dx && !dy) return { x: cx, y: cy };
      var scale = Math.min(
        dx ? (fromRect.width / 2) / Math.abs(dx) : Infinity,
        dy ? (fromRect.height / 2) / Math.abs(dy) : Infinity
      );
      return { x: cx + dx * scale, y: cy + dy * scale };
    }

    function drawEdges() {
      if (wrap.classList.contains('hg-vertical')) {
        svg.replaceChildren();
        return;
      }
      var stageRect = stage.getBoundingClientRect();
      if (!stageRect.width || !stageRect.height) {
        svg.replaceChildren();
        return;
      }
      svg.setAttribute('viewBox', '0 0 ' + stageRect.width + ' ' + stageRect.height);
      var defs = svgCreate('defs');
      function marker(id, color) {
        var mark = svgCreate('marker', {
          id: id,
          viewBox: '0 0 10 10',
          refX: '9',
          refY: '5',
          markerWidth: '9',
          markerHeight: '9',
          orient: 'auto',
          markerUnits: 'userSpaceOnUse'
        });
        var arrow = svgCreate('path', { d: 'M0 0 L10 5 L0 10 z', fill: color });
        mark.appendChild(arrow);
        return mark;
      }
      var baseMarker = uid + '-arrow';
      var pathMarker = uid + '-arrow-path';
      defs.appendChild(marker(baseMarker, '#888888'));
      defs.appendChild(marker(pathMarker, '#ff704d'));
      svg.replaceChildren(defs);

      graph.edges.forEach(function (edge) {
        var fromButton = buttons.get(edge.from);
        var toButton = buttons.get(edge.to);
        if (!fromButton || !toButton) return;
        var fromRect = fromButton.getBoundingClientRect();
        var toRect = toButton.getBoundingClientRect();
        if (!fromRect.width || !toRect.width) return;
        var start = boundary(fromRect, toRect);
        var end = boundary(toRect, fromRect);
        var dx = end.x - start.x;
        var dy = end.y - start.y;
        var length = Math.sqrt(dx * dx + dy * dy) || 1;
        var line = svgCreate('line', {
          x1: start.x - stageRect.left,
          y1: start.y - stageRect.top,
          x2: end.x - stageRect.left - dx / length * 3,
          y2: end.y - stageRect.top - dy / length * 3
        });
        var key = edgeKey(edge);
        var isPath = state.pathEdges.has(key);
        var isNeighbor = !isPath && (edge.from === selectedId || edge.to === selectedId);
        var classes = 'hg-edge' + (isPath ? ' is-path' : isNeighbor ? ' is-neighbor' : '');
        if (isPath && state.reverse && key === edgeKey(state.reverse)) classes += ' is-reverse';
        line.setAttribute('class', classes);
        line.setAttribute('marker-end', 'url(#' + (isPath ? pathMarker : baseMarker) + ')');
        svg.appendChild(line);
      });
    }

    var raf = 0;
    function scheduleDraw() {
      if (raf) global.cancelAnimationFrame(raf);
      raf = global.requestAnimationFrame(function () {
        raf = 0;
        updateMode();
      });
    }

    function updateMode() {
      var vertical = verticalNow();
      wrap.classList.toggle('hg-vertical', vertical);
      applyLayout(vertical);
      if (vertical) {
        svg.replaceChildren();
      } else {
        drawEdges();
      }
    }

    if (global.ResizeObserver) {
      var observer = new global.ResizeObserver(scheduleDraw);
      observer.observe(stage);
    }
    global.addEventListener('resize', scheduleDraw);
    if (media) {
      if (media.addEventListener) media.addEventListener('change', scheduleDraw);
      else if (media.addListener) media.addListener(scheduleDraw);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleDraw);

    var startVertical = verticalNow();
    wrap.classList.toggle('hg-vertical', startVertical);
    applyLayout(startVertical);
    applyState(false);
    updateMode();

    return {
      select: select,
      get selectedId() { return selectedId; },
      root: root
    };
  }

  var api = {
    data: DATA,
    validate: validate,
    render: render,
    renderAll: function (options) {
      Array.prototype.forEach.call(
        document.querySelectorAll('[data-handoff-view]'),
        function (root) { render(root, options); }
      );
    }
  };

  global.HandoffGraph = api;

  function initAll() {
    api.renderAll();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll);
  else initAll();
})(window);
