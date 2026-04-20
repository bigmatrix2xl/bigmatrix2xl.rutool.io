const els = {
  sourceText: document.getElementById('sourceText'),
  contextSelect: document.getElementById('contextSelect'),
  exceptionsInput: document.getElementById('exceptionsInput'),
  analyzeBtn: document.getElementById('analyzeBtn'),
  clearBtn: document.getElementById('clearBtn'),
  sampleBtn: document.getElementById('sampleBtn'),
  highlightedText: document.getElementById('highlightedText'),
  findingsList: document.getElementById('findingsList'),
  summaryBadges: document.getElementById('summaryBadges'),
  analysisMeta: document.getElementById('analysisMeta'),
  copyReportBtn: document.getElementById('copyReportBtn'),
  downloadReportBtn: document.getElementById('downloadReportBtn'),
  fileInput: document.getElementById('fileInput'),
  knowledgeContent: document.getElementById('knowledgeContent'),
  toggleKnowledgeBtn: document.getElementById('toggleKnowledgeBtn')
};

const SAMPLE_TEXT = 'Фокус на разработке интернет-магазинов и B2B-порталов, а также на SEO и GEO продвижении. Берём проекты в работу надолго: запускаем, развиваем, поддерживаем.';

const escapeHtml = (value) => value
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#039;');

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function getExceptions() {
  return els.exceptionsInput.value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => item.toLowerCase());
}

function buildKnowledgeBaseUI() {
  const cards = [];

  cards.push(`
    <article class="knowledge-card">
      <h3>Как читать результат</h3>
      <ul>
        <li><strong>Высокий риск</strong> — явная латиница, латинские аббревиатуры, или слова из базы, которые лучше сразу заменить.</li>
        <li><strong>Сомнительно</strong> — вероятный англицизм или спорное слово: лучше проверить по словарям либо заменить на русский аналог.</li>
        <li><strong>Низкий риск</strong> — замечание стилистического характера или место, где нужна ручная проверка контекста.</li>
      </ul>
    </article>
  `);

  cards.push(`
    <article class="knowledge-card">
      <h3>Основные правовые ориентиры</h3>
      <ul>
        ${window.KNOWLEDGE_BASE.sources.map((source) => `<li><strong>${escapeHtml(source.title)}.</strong> ${escapeHtml(source.summary)}</li>`).join('')}
      </ul>
    </article>
  `);

  cards.push(`
    <article class="knowledge-card">
      <h3>Что инструмент проверяет</h3>
      <ul>
        ${window.KNOWLEDGE_BASE.rules.map((rule) => `<li><strong>${escapeHtml(rule.title)}.</strong> ${escapeHtml(rule.details)}</li>`).join('')}
      </ul>
    </article>
  `);

  cards.push(`
    <article class="knowledge-card">
      <h3>Чего инструмент не умеет гарантировать</h3>
      <ul>
        <li>Не подтверждает регистрацию товарного знака и не знает, является ли слово действительно охраняемым брендом.</li>
        <li>Не проверяет визуальную равнозначность двуязычного оформления на макете или вывеске.</li>
        <li>Не заменяет нормативные словари и юридическую экспертизу по спорным словам.</li>
        <li>Не определяет автоматически, является ли весь текст рекламой в юридическом смысле.</li>
      </ul>
    </article>
  `);

  els.knowledgeContent.innerHTML = cards.join('');
}

function addFinding(findings, finding) {
  const key = `${finding.start}:${finding.end}:${finding.term.toLowerCase()}:${finding.reason}`;
  if (findings.some((item) => item.key === key)) {
    return;
  }

  findings.push({ ...finding, key });
}

function isIgnoredToken(token, exceptions) {
  const value = token.toLowerCase();
  return exceptions.some((item) => item && (value === item || value.includes(item) || item.includes(value)));
}

function collectMatches(text, pattern) {
  return [...text.matchAll(pattern)].map((match) => ({
    value: match[0],
    start: match.index,
    end: match.index + match[0].length
  }));
}

function overlapsWithProtectedRange(start, end, protectedRanges) {
  return protectedRanges.some((range) => start < range.end && end > range.start);
}

function analyzeText(text, context, exceptions) {
  const findings = [];
  const protectedRanges = [];

  const markProtected = (pattern) => {
    collectMatches(text, pattern).forEach((match) => protectedRanges.push(match));
  };

  markProtected(window.KNOWLEDGE_BASE.patterns.url);
  markProtected(window.KNOWLEDGE_BASE.patterns.email);
  markProtected(window.KNOWLEDGE_BASE.patterns.domain);

  const riskyTermsIndex = new Map();
  window.KNOWLEDGE_BASE.riskyTerms.forEach((item) => riskyTermsIndex.set(item.term.toLowerCase(), item));

  const suspiciousIndex = new Map();
  window.KNOWLEDGE_BASE.suspiciousLoanwords.forEach((item) => suspiciousIndex.set(item.term.toLowerCase(), item));

  const latinMatches = collectMatches(text, new RegExp(window.KNOWLEDGE_BASE.patterns.latinWord, 'g'));
  latinMatches.forEach((match) => {
    if (overlapsWithProtectedRange(match.start, match.end, protectedRanges)) {
      return;
    }
    if (isIgnoredToken(match.value, exceptions)) {
      return;
    }

    const knownRisk = riskyTermsIndex.get(match.value.toLowerCase());

    addFinding(findings, {
      term: match.value,
      start: match.start,
      end: match.end,
      severity: knownRisk?.severity || (context === 'internal' ? 'low' : 'high'),
      category: knownRisk ? 'Явно рискованное слово' : 'Латиница',
      reason: knownRisk?.reason || 'В публичной информации и рекламе латиница без русского эквивалента часто образует риск.',
      suggestion: knownRisk?.suggestions?.join(' / ') || 'Дайте русский эквивалент или продублируйте смысл на русском.',
      source: knownRisk ? '53-ФЗ / 168-ФЗ / 38-ФЗ' : '53-ФЗ / 168-ФЗ'
    });
  });

  const mixedMatches = collectMatches(text, new RegExp(window.KNOWLEDGE_BASE.patterns.mixedWord, 'g'));
  mixedMatches.forEach((match) => {
    if (overlapsWithProtectedRange(match.start, match.end, protectedRanges)) {
      return;
    }
    if (isIgnoredToken(match.value, exceptions)) {
      return;
    }

    addFinding(findings, {
      term: match.value,
      start: match.start,
      end: match.end,
      severity: context === 'internal' ? 'low' : 'high',
      category: 'Смешанное написание',
      reason: 'Слово содержит и кириллицу, и латиницу. Для публичной информации это обычно плохой паттерн.',
      suggestion: 'Сделайте единообразное русское написание или вынесите охраняемый бренд в исключения.',
      source: '53-ФЗ / 168-ФЗ'
    });
  });

  window.KNOWLEDGE_BASE.suspiciousLoanwords.forEach((item) => {
    if (!item.contexts.includes(context) && context !== 'internal') {
      return;
    }
    const pattern = new RegExp(`\\b${escapeRegex(item.term)}\\b`, 'giu');
    collectMatches(text, pattern).forEach((match) => {
      if (isIgnoredToken(match.value, exceptions)) {
        return;
      }
      addFinding(findings, {
        term: match.value,
        start: match.start,
        end: match.end,
        severity: context === 'internal' ? 'low' : item.severity,
        category: 'Спорный англицизм',
        reason: item.reason,
        suggestion: item.suggestions.join(' / '),
        source: '53-ФЗ / словари / внешняя сверка'
      });
    });
  });

  if (context !== 'internal') {
    const acronymPattern = /\b[A-Z]{2,6}\b/g;
    collectMatches(text, acronymPattern).forEach((match) => {
      if (overlapsWithProtectedRange(match.start, match.end, protectedRanges)) {
        return;
      }
      if (isIgnoredToken(match.value, exceptions)) {
        return;
      }
      if (riskyTermsIndex.has(match.value.toLowerCase())) {
        return;
      }

      addFinding(findings, {
        term: match.value,
        start: match.start,
        end: match.end,
        severity: 'medium',
        category: 'Латинская аббревиатура',
        reason: 'Аббревиатура на латинице без русской расшифровки может быть непонятна потребителю.',
        suggestion: 'Добавьте русскую расшифровку рядом.',
        source: '53-ФЗ / 168-ФЗ / 38-ФЗ'
      });
    });
  }

  findings.sort((a, b) => a.start - b.start || b.end - a.end);
  return findings;
}

function buildHighlightedHtml(text, findings) {
  if (!text.trim()) {
    return 'Здесь появится подсветка спорных фрагментов.';
  }

  if (!findings.length) {
    return escapeHtml(text);
  }

  const filtered = [];
  let lastEnd = -1;
  findings.forEach((item) => {
    if (item.start >= lastEnd) {
      filtered.push(item);
      lastEnd = item.end;
    }
  });

  let output = '';
  let cursor = 0;
  filtered.forEach((item) => {
    output += escapeHtml(text.slice(cursor, item.start));
    output += `<span class="mark ${item.severity}" title="${escapeHtml(item.reason)}">${escapeHtml(text.slice(item.start, item.end))}</span>`;
    cursor = item.end;
  });
  output += escapeHtml(text.slice(cursor));
  return output;
}

function renderBadges(findings) {
  const counts = { high: 0, medium: 0, low: 0 };
  findings.forEach((item) => counts[item.severity] += 1);

  const badges = [];
  if (!findings.length) {
    badges.push('<span class="badge ok">Явных рисков не найдено</span>');
  } else {
    if (counts.high) badges.push(`<span class="badge high">Высокий риск: ${counts.high}</span>`);
    if (counts.medium) badges.push(`<span class="badge medium">Сомнительно: ${counts.medium}</span>`);
    if (counts.low) badges.push(`<span class="badge low">Низкий риск: ${counts.low}</span>`);
  }
  els.summaryBadges.innerHTML = badges.join('');
}

function renderFindings(findings, context) {
  if (!findings.length) {
    els.findingsList.innerHTML = `
      <div class="finding-card">
        <div class="finding-top">
          <div class="finding-term">Нарушения не подсвечены</div>
          <span class="badge ok">ОК</span>
        </div>
        <p class="finding-reason"><strong>Что это значит:</strong> инструмент не нашёл явной латиницы, смешанного написания или слов из риск-базы для контекста «${escapeHtml(window.KNOWLEDGE_BASE.contexts[context])}».</p>
        <p class="finding-source"><strong>Но проверьте вручную:</strong> товарные знаки, спорные заимствования, а также макеты, где русский и иностранный текст стоят рядом.</p>
      </div>
    `;
    return;
  }

  els.findingsList.innerHTML = findings.map((item, index) => `
    <article class="finding-card">
      <div class="finding-top">
        <div class="finding-term">${index + 1}. ${escapeHtml(item.term)}</div>
        <span class="badge ${item.severity}">${item.severity === 'high' ? 'Высокий риск' : item.severity === 'medium' ? 'Сомнительно' : 'Низкий риск'}</span>
      </div>
      <p class="finding-meta"><strong>Категория:</strong> ${escapeHtml(item.category)}</p>
      <p class="finding-reason"><strong>Почему подсвечено:</strong> ${escapeHtml(item.reason)}</p>
      <p class="finding-suggestion"><strong>Что сделать:</strong> ${escapeHtml(item.suggestion)}</p>
      <p class="finding-source"><strong>Основание:</strong> ${escapeHtml(item.source)}</p>
    </article>
  `).join('');
}

function buildMeta(text, findings, context, exceptions) {
  if (!text.trim()) {
    return 'Выберите контекст и нажмите «Проверить текст».';
  }

  if (!findings.length) {
    return `Контекст: <strong>${escapeHtml(window.KNOWLEDGE_BASE.contexts[context])}</strong>. Явных проблем не найдено. Проверьте отдельно товарные знаки, спорные заимствования и случаи, когда русский текст дублируется иностранным.`;
  }

  const highRisk = findings.filter((item) => item.severity === 'high').length;
  const mediumRisk = findings.filter((item) => item.severity === 'medium').length;
  const lowRisk = findings.filter((item) => item.severity === 'low').length;

  const notes = [];
  if (highRisk) notes.push(`${highRisk} фрагм. с высоким риском`);
  if (mediumRisk) notes.push(`${mediumRisk} спорн.`);
  if (lowRisk) notes.push(`${lowRisk} низкий риск`);

  return `Контекст: <strong>${escapeHtml(window.KNOWLEDGE_BASE.contexts[context])}</strong>. Найдено ${findings.length} проблемных мест: ${notes.join(', ')}. ${exceptions.length ? `Исключения учтены: <strong>${escapeHtml(exceptions.join(', '))}</strong>.` : ''}`;
}

function buildReport(text, context, findings) {
  const lines = [];
  lines.push('ОТЧЁТ ПО ПРОВЕРКЕ ТЕКСТА');
  lines.push('');
  lines.push(`Дата: ${new Date().toLocaleString('ru-RU')}`);
  lines.push(`Контекст: ${window.KNOWLEDGE_BASE.contexts[context]}`);
  lines.push(`Количество найденных мест: ${findings.length}`);
  lines.push('');
  lines.push('ИСХОДНЫЙ ТЕКСТ:');
  lines.push(text || '(пусто)');
  lines.push('');

  if (!findings.length) {
    lines.push('Явных рисков не найдено.');
  } else {
    lines.push('НАЙДЕННЫЕ МЕСТА:');
    findings.forEach((item, index) => {
      lines.push(`${index + 1}. ${item.term}`);
      lines.push(`   Уровень: ${item.severity}`);
      lines.push(`   Категория: ${item.category}`);
      lines.push(`   Почему: ${item.reason}`);
      lines.push(`   Что сделать: ${item.suggestion}`);
      lines.push(`   Основание: ${item.source}`);
      lines.push('');
    });
  }

  lines.push('ОГРАНИЧЕНИЯ:');
  lines.push('- Инструмент не проверяет регистрацию товарных знаков.');
  lines.push('- Инструмент не заменяет проверку по нормативным словарям и юридическую экспертизу.');
  lines.push('- Инструмент не определяет автоматически рекламный статус текста во всех пограничных случаях.');

  return lines.join('\n');
}

function performAnalysis() {
  const text = els.sourceText.value;
  const context = els.contextSelect.value;
  const exceptions = getExceptions();
  const findings = analyzeText(text, context, exceptions);

  els.highlightedText.classList.toggle('empty', !text.trim());
  els.highlightedText.innerHTML = buildHighlightedHtml(text, findings);
  els.analysisMeta.innerHTML = buildMeta(text, findings, context, exceptions);
  renderBadges(findings);
  renderFindings(findings, context);

  window.__LAST_REPORT__ = buildReport(text, context, findings);
}

els.analyzeBtn.addEventListener('click', performAnalysis);
els.contextSelect.addEventListener('change', performAnalysis);
els.clearBtn.addEventListener('click', () => {
  els.sourceText.value = '';
  performAnalysis();
});
els.sampleBtn.addEventListener('click', () => {
  els.sourceText.value = SAMPLE_TEXT;
  performAnalysis();
});
els.copyReportBtn.addEventListener('click', async () => {
  const report = window.__LAST_REPORT__ || buildReport(els.sourceText.value, els.contextSelect.value, []);
  try {
    await navigator.clipboard.writeText(report);
    els.copyReportBtn.textContent = 'Отчёт скопирован';
    setTimeout(() => { els.copyReportBtn.textContent = 'Скопировать отчёт'; }, 1600);
  } catch (error) {
    alert('Не удалось скопировать отчёт в буфер обмена.');
  }
});
els.downloadReportBtn.addEventListener('click', () => {
  const report = window.__LAST_REPORT__ || buildReport(els.sourceText.value, els.contextSelect.value, []);
  const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'otchet-po-proverke-teksta.txt';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});

els.fileInput.addEventListener('change', async (event) => {
  const [file] = event.target.files || [];
  if (!file) {
    return;
  }

  const text = await file.text();
  els.sourceText.value = text;
  performAnalysis();
});

els.toggleKnowledgeBtn.addEventListener('click', () => {
  els.knowledgeContent.classList.toggle('hidden');
});

buildKnowledgeBaseUI();
performAnalysis();
