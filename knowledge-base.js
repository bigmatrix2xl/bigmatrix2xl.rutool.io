window.KNOWLEDGE_BASE = {
  version: '1.0',
  updatedAt: '2026-04-20',
  contexts: {
    public: 'Публичная информация для потребителя',
    advertising: 'Реклама / продающий текст',
    email: 'Письмо / сообщение клиенту',
    internal: 'Внутренний текст / черновик'
  },
  sources: [
    {
      id: '53-FZ',
      title: 'Федеральный закон «О государственном языке Российской Федерации» № 53-ФЗ',
      summary: 'Русский язык обязателен в ряде сфер, а нормы современного русского литературного языка определяются по нормативным словарям, справочникам и грамматикам.'
    },
    {
      id: '52-FZ-2023',
      title: 'Федеральный закон от 28.02.2023 № 52-ФЗ',
      summary: 'Уточнил, что нормы языка для целей 53-ФЗ фиксируются в нормативных словарях, справочниках и грамматиках.'
    },
    {
      id: '168-FZ-2025',
      title: 'Федеральный закон от 24.06.2025 № 168-ФЗ',
      summary: 'С 1 марта 2026 года усилил требования к использованию русского языка в публичной информации для потребителей и других сферах.'
    },
    {
      id: 'ZPP-10.1',
      title: 'Статья 10.1 Закона РФ «О защите прав потребителей»',
      summary: 'Публичная информация для потребителей, не являющаяся рекламой, должна быть на русском языке. Иностранный язык допускается дополнительно, а не вместо русского.'
    },
    {
      id: '38-FZ',
      title: 'Федеральный закон «О рекламе» № 38-ФЗ',
      summary: 'В рекламе нельзя использовать иностранные слова и выражения, если они могут искажать смысл или вводить в заблуждение.'
    },
    {
      id: '1102-r-2025',
      title: 'Распоряжение Правительства РФ от 30.04.2025 № 1102-р',
      summary: 'Утвердило список нормативных словарей, справочников и грамматик, на которые ориентируются при использовании русского языка как государственного.'
    },
    {
      id: 'NSF',
      title: 'Национальный словарный фонд',
      summary: 'Государственный цифровой ресурс с нормативными словарями и сведениями о нормах современного русского литературного языка.'
    }
  ],
  rules: [
    {
      id: 'public-russian-main',
      title: 'Публичная информация должна быть на русском языке',
      appliesTo: ['public', 'email'],
      severity: 'high',
      details: 'Для информации, предназначенной для публичного ознакомления потребителей, русский должен быть основным. Иностранный язык может идти дополнительно, но не вместо русского.'
    },
    {
      id: 'advertising-meaning',
      title: 'В рекламе опасны иностранные слова, искажающие смысл',
      appliesTo: ['advertising'],
      severity: 'high',
      details: 'Рекламные формулировки с иностранными словами и аббревиатурами особенно рискованны, если без русского эквивалента потребитель может понять смысл не полностью.'
    },
    {
      id: 'normative-dictionaries',
      title: 'Норма русского языка подтверждается словарями',
      appliesTo: ['public', 'advertising', 'email'],
      severity: 'medium',
      details: 'Если слово выглядит как свежий англицизм или нестандартное заимствование, его стоит сверять по нормативным словарям или через внешний сервис.'
    },
    {
      id: 'exceptions-trademark',
      title: 'Есть исключения',
      appliesTo: ['public', 'advertising', 'email', 'internal'],
      severity: 'low',
      details: 'Требования обычно не распространяются на фирменные наименования, товарные знаки и знаки обслуживания. Но инструмент не может сам проверить регистрацию знака.'
    }
  ],
  riskyTerms: [
    {
      term: 'SEO',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латинская аббревиатура без русского эквивалента.',
      suggestions: ['поисковое продвижение', 'оптимизация для поисковых систем']
    },
    {
      term: 'GEO',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латинская аббревиатура, смысл которой без расшифровки может быть неочевиден.',
      suggestions: ['продвижение в нейросетях', 'оптимизация для ответов ИИ', 'присутствие бренда в нейросетях']
    },
    {
      term: 'B2B',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латинско-цифровое обозначение без русского дубликата.',
      suggestions: ['для бизнеса', 'для корпоративных клиентов', 'для компаний']
    },
    {
      term: 'B2C',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латинско-цифровое обозначение без русского дубликата.',
      suggestions: ['для розничных клиентов', 'для частных клиентов']
    },
    {
      term: 'CRM',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латинская аббревиатура в публичном тексте.',
      suggestions: ['CRM-система', 'система управления клиентами', 'система работы с клиентами']
    },
    {
      term: 'API',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латинская аббревиатура в публичной информации.',
      suggestions: ['программный интерфейс', 'API (программный интерфейс)']
    },
    {
      term: 'UI',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латинская аббревиатура в публичной информации.',
      suggestions: ['пользовательский интерфейс', 'UI (интерфейс)']
    },
    {
      term: 'UX',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латинская аббревиатура в публичной информации.',
      suggestions: ['пользовательский опыт', 'UX (пользовательский опыт)']
    },
    {
      term: 'sale',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Иностранное слово на латинице вместо русского аналога.',
      suggestions: ['распродажа', 'скидки']
    },
    {
      term: 'open',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латиница в публичной информации.',
      suggestions: ['открыто', 'мы открыты']
    },
    {
      term: 'coffee',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латиница в публичной информации.',
      suggestions: ['кофе']
    },
    {
      term: 'fresh',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латиница в публичной информации.',
      suggestions: ['свежий', 'свежевыжатый']
    },
    {
      term: 'beauty',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латиница в публичной информации.',
      suggestions: ['красота', 'салон красоты']
    },
    {
      term: 'fitness',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латиница в публичной информации.',
      suggestions: ['фитнес', 'спортивный клуб']
    },
    {
      term: 'spa',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латиница в публичной информации.',
      suggestions: ['спа', 'оздоровительный комплекс']
    },
    {
      term: 'performance',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латиница в публичном или рекламном тексте.',
      suggestions: ['результативный', 'перфоманс-маркетинг', 'маркетинг с оплатой за результат']
    },
    {
      term: 'email',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латинское слово без русского эквивалента рядом.',
      suggestions: ['электронная почта', 'почтовая рассылка']
    },
    {
      term: 'digital',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латиница в публичном тексте.',
      suggestions: ['цифровой', 'digital-маркетинг (цифровой маркетинг)']
    },
    {
      term: 'SMM',
      severity: 'high',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Латинская аббревиатура без пояснения.',
      suggestions: ['продвижение в соцсетях', 'SMM (продвижение в соцсетях)']
    }
  ],
  suspiciousLoanwords: [
    {
      term: 'брейншторм',
      severity: 'medium',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Свежий англицизм; лучше заменить русским словом или проверить по словарям.',
      suggestions: ['мозговой штурм']
    },
    {
      term: 'апсейл',
      severity: 'medium',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Заимствование, которое часто заменяют русским аналогом.',
      suggestions: ['допродажа', 'продажа более дорогого решения']
    },
    {
      term: 'лонгрид',
      severity: 'medium',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Свежий англицизм; желательно использовать русский эквивалент.',
      suggestions: ['большая статья', 'развёрнутый материал']
    },
    {
      term: 'фаундер',
      severity: 'medium',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Разговорное заимствование, безопаснее заменить.',
      suggestions: ['основатель']
    },
    {
      term: 'тулза',
      severity: 'medium',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Неформальное заимствование.',
      suggestions: ['инструмент', 'сервис']
    },
    {
      term: 'опенспейс',
      severity: 'medium',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Заимствование; желательно проверить по словарям или заменить.',
      suggestions: ['открытое офисное пространство']
    },
    {
      term: 'кринж',
      severity: 'medium',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Сленговое заимствование.',
      suggestions: ['неловкость', 'испанский стыд']
    },
    {
      term: 'краш',
      severity: 'medium',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Сленговое заимствование.',
      suggestions: ['симпатия', 'предмет симпатии']
    },
    {
      term: 'флоу',
      severity: 'medium',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Заимствование без точного нормативного статуса в деловых текстах.',
      suggestions: ['поток', 'процесс', 'сценарий']
    },
    {
      term: 'диджитал',
      severity: 'medium',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Широко употребимое, но лучше сопровождать русским эквивалентом.',
      suggestions: ['цифровой', 'digital (цифровой)']
    },
    {
      term: 'перфоманс',
      severity: 'medium',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Заимствование; в продажных текстах лучше расшифровать.',
      suggestions: ['результативный', 'с оплатой за результат']
    },
    {
      term: 'лендинг',
      severity: 'medium',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Деловое заимствование; лучше дать русский аналог.',
      suggestions: ['посадочная страница', 'одностраничный сайт']
    },
    {
      term: 'бриф',
      severity: 'medium',
      contexts: ['public', 'advertising', 'email'],
      reason: 'Деловое заимствование; в клиентском тексте стоит заменить.',
      suggestions: ['анкета проекта', 'вводные данные']
    }
  ],
  lowRiskTerms: [
    {
      term: 'интернет-магазин',
      comment: 'Обычно воспринимается как нормальное русское слово, но окончательную норму лучше сверять по словарям.'
    },
    {
      term: 'фокус',
      comment: 'Не выглядит проблемным словом сам по себе.'
    },
    {
      term: 'портал',
      comment: 'Обычно не вызывает риска сам по себе.'
    },
    {
      term: 'маркетинг',
      comment: 'Широко употребимое слово, но в клиентских текстах иногда полезно дать более понятный русский эквивалент.'
    }
  ],
  patterns: {
    url: /https?:\/\/[^\s]+/gi,
    email: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,
    domain: /\b(?:[a-z0-9-]+\.)+[a-z]{2,}\b/gi,
    latinWord: /\b[A-Za-z][A-Za-z0-9+\-_/]*\b/g,
    mixedWord: /\b(?=[A-Za-zА-Яа-яЁё0-9_-]*[A-Za-z])(?=[A-Za-zА-Яа-яЁё0-9_-]*[А-Яа-яЁё])[A-Za-zА-Яа-яЁё0-9+\-_/]+\b/g,
    cyrillicWord: /\b[А-Яа-яЁё][А-Яа-яЁё-]*\b/g
  }
};
