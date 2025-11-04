import React, { useState, useEffect } from 'react';
import { CheckCircle, Circle, Book, Youtube, Code, ExternalLink, Search, Moon, Sun, Download, Share2, Trophy, Target, Zap, TrendingUp } from 'lucide-react';

export default function WebDevRoadmap() {
  const [completedStages, setCompletedStages] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedStage, setExpandedStage] = useState(null);

  // Загрузка данных из localStorage при монтировании
  useEffect(() => {
    const savedProgress = localStorage.getItem('webdev-progress');
    const savedTheme = localStorage.getItem('webdev-theme');
    
    if (savedProgress) {
      setCompletedStages(JSON.parse(savedProgress));
    }
    if (savedTheme === 'dark') {
      setDarkMode(true);
    }
  }, []);

  // Автосохранение в localStorage
  useEffect(() => {
    localStorage.setItem('webdev-progress', JSON.stringify(completedStages));
    localStorage.setItem('webdev-theme', darkMode ? 'dark' : 'light');
  }, [completedStages, darkMode]);

  const toggleComplete = (stageId) => {
    if (completedStages.includes(stageId)) {
      setCompletedStages(completedStages.filter(id => id !== stageId));
    } else {
      setCompletedStages([...completedStages, stageId]);
    }
  };

  const roadmapData = [
    {
      id: 1,
      title: "Основы: HTML & CSS",
      duration: "2-4 недели",
      difficulty: "Начальный",
      estimatedHours: 40,
      description: "Фундамент веб-разработки. HTML создает структуру страницы, CSS отвечает за визуальное оформление.",
      topics: [
        {
          title: "HTML",
          items: [
            "Структура HTML документа (DOCTYPE, head, body)",
            "Семантические теги (article, section, nav, header, footer)",
            "Формы: input, textarea, select, валидация",
            "Таблицы, списки (ul, ol, dl)",
            "Мультимедиа: audio, video, picture",
            "Атрибуты data-*, aria для доступности",
            "SEO-оптимизация: meta теги, Open Graph"
          ]
        },
        {
          title: "CSS",
          items: [
            "Селекторы: классы, id, атрибуты, псевдоклассы",
            "Box Model: margin, padding, border, box-sizing",
            "Flexbox: создание гибких макетов",
            "Grid: двумерные сетки",
            "Позиционирование: static, relative, absolute, fixed, sticky",
            "Адаптивный дизайн: media queries, mobile-first",
            "Переменные CSS (custom properties)",
            "Анимации и transitions",
            "Препроцессоры: SASS/SCSS основы"
          ]
        }
      ],
      resources: [
        { name: "MDN HTML Guide", url: "https://developer.mozilla.org/ru/docs/Learn/HTML", type: "book" },
        { name: "MDN CSS Guide", url: "https://developer.mozilla.org/ru/docs/Learn/CSS", type: "book" },
        { name: "HTML Academy", url: "https://htmlacademy.ru/", type: "code" },
        { name: "Flexbox Froggy (игра)", url: "https://flexboxfroggy.com/", type: "code" },
        { name: "Grid Garden (игра)", url: "https://cssgridgarden.com/", type: "code" },
        { name: "CSS Tricks", url: "https://css-tricks.com/", type: "book" },
        { name: "Kevin Powell (YouTube)", url: "https://www.youtube.com/@KevinPowell", type: "youtube" },
        { name: "Can I Use", url: "https://caniuse.com/", type: "book" }
      ],
      projects: [
        "Лендинг для кафе/ресторана с адаптивом",
        "Портфолио-страница с анимациями",
        "Форма регистрации с валидацией",
        "Клон страницы известного сайта"
      ]
    },
    {
      id: 2,
      title: "JavaScript - Основы",
      duration: "4-6 недель",
      difficulty: "Начальный",
      estimatedHours: 80,
      description: "JavaScript делает веб-страницы интерактивными. Изучите основы программирования и работу с браузером.",
      topics: [
        {
          title: "Основы языка",
          items: [
            "Переменные: let, const, var (область видимости)",
            "Типы данных: string, number, boolean, null, undefined, symbol, BigInt",
            "Операторы: арифметические, логические, сравнения",
            "Условные конструкции: if, else, switch, тернарный оператор",
            "Циклы: for, while, do...while, for...of, for...in",
            "Функции: объявление, стрелочные функции, параметры по умолчанию",
            "Массивы: методы map, filter, reduce, find, forEach, some, every",
            "Объекты: создание, методы, this, Object.keys/values/entries",
            "Spread/Rest операторы",
            "Destructuring assignment"
          ]
        },
        {
          title: "DOM и браузер",
          items: [
            "Что такое DOM (Document Object Model)",
            "Поиск элементов: querySelector, getElementById, getElementsByClassName",
            "Изменение элементов: innerHTML, textContent, style, classList",
            "Создание и удаление элементов: createElement, appendChild, remove",
            "События: addEventListener, типы событий (click, input, submit, mouseover)",
            "Event delegation (делегирование событий)",
            "Event object: preventDefault, stopPropagation",
            "Работа с формами: FormData API",
            "BOM: window, location, navigator, history"
          ]
        }
      ],
      resources: [
        { name: "Learn JavaScript (ru)", url: "https://learn.javascript.ru/", type: "book" },
        { name: "MDN JavaScript", url: "https://developer.mozilla.org/ru/docs/Web/JavaScript", type: "book" },
        { name: "JavaScript.info", url: "https://javascript.info/", type: "book" },
        { name: "FreeCodeCamp", url: "https://www.freecodecamp.org/", type: "code" },
        { name: "Traversy Media (YouTube)", url: "https://www.youtube.com/@TraversyMedia", type: "youtube" },
        { name: "Codewars (практика)", url: "https://www.codewars.com/", type: "code" },
        { name: "Eloquent JavaScript", url: "https://eloquentjavascript.net/", type: "book" }
      ],
      projects: [
        "Todo приложение с фильтрацией",
        "Калькулятор с историей операций",
        "Таймер/секундомер с lap times",
        "Игра: угадай число с подсказками",
        "Слайдер изображений",
        "Модальные окна"
      ]
    },
    {
      id: 3,
      title: "JavaScript - Продвинутый",
      duration: "4-6 недель",
      difficulty: "Средний",
      estimatedHours: 90,
      description: "Глубокое понимание JavaScript: асинхронность, современный синтаксис, паттерны программирования.",
      topics: [
        {
          title: "ES6+ возможности",
          items: [
            "Arrow functions и this context",
            "Destructuring: массивов и объектов",
            "Spread и Rest операторы (...)",
            "Template literals (шаблонные строки)",
            "Modules: import/export, default export, dynamic import",
            "Classes: constructor, методы, наследование, static",
            "Optional chaining (?.)",
            "Nullish coalescing (??)",
            "Private fields (#field)",
            "Symbols и их применение"
          ]
        },
        {
          title: "Асинхронность",
          items: [
            "Callback функции и callback hell",
            "Promises: then, catch, finally, chaining",
            "Async/Await синтаксис",
            "Fetch API: GET, POST, PUT, DELETE запросы",
            "Обработка ошибок: try/catch",
            "JSON: parse, stringify",
            "CORS и работа с API",
            "Promise.all, Promise.race, Promise.allSettled",
            "AbortController для отмены запросов"
          ]
        },
        {
          title: "Продвинутые концепции",
          items: [
            "Closures (замыкания) и их применение",
            "Hoisting и Temporal Dead Zone",
            "Event Loop и Call Stack",
            "Prototype и прототипное наследование",
            "Higher-order functions",
            "Debounce и throttle",
            "Memoization",
            "Recursion (рекурсия)",
            "Regular Expressions (RegEx)"
          ]
        }
      ],
      resources: [
        { name: "JavaScript.info - Advanced", url: "https://javascript.info/async", type: "book" },
        { name: "You Don't Know JS", url: "https://github.com/getify/You-Dont-Know-JS", type: "book" },
        { name: "Eloquent JavaScript", url: "https://eloquentjavascript.net/", type: "book" },
        { name: "Fun Fun Function (YouTube)", url: "https://www.youtube.com/@funfunfunction", type: "youtube" },
        { name: "JavaScript30", url: "https://javascript30.com/", type: "code" },
        { name: "LeetCode", url: "https://leetcode.com/", type: "code" }
      ],
      projects: [
        "Погодное приложение (OpenWeatherMap API)",
        "Поиск фильмов (TMDB/OMDB API)",
        "Генератор случайных цитат (Quotable API)",
        "Infinite scroll галерея (Unsplash API)",
        "Currency converter",
        "GitHub профиль поиск"
      ]
    },
    {
      id: 4,
      title: "Git и GitHub",
      duration: "1-2 недели",
      difficulty: "Начальный",
      estimatedHours: 20,
      description: "Система контроля версий - обязательный инструмент для любого разработчика. Учитесь работать в команде.",
      topics: [
        {
          title: "Git основы",
          items: [
            "Установка и настройка Git (config)",
            "git init - инициализация репозитория",
            "git add, git commit - сохранение изменений",
            "git status, git log, git diff - просмотр истории",
            "git branch - создание и управление ветками",
            "git checkout / git switch",
            "git merge - слияние веток",
            "git rebase - перебазирование",
            "git stash - временное сохранение",
            ".gitignore - игнорирование файлов",
            "git reset и git revert",
            "git cherry-pick"
          ]
        },
        {
          title: "GitHub",
          items: [
            "Создание репозитория",
            "git push, git pull, git fetch - синхронизация",
            "git clone - клонирование проекта",
            "Pull Requests - код ревью",
            "Issues - трекинг задач и багов",
            "GitHub Pages - бесплатный хостинг",
            "README.md - документация проекта",
            "GitHub Actions - CI/CD",
            "Forks и contributing",
            "Collaborative workflow (Git Flow)"
          ]
        }
      ],
      resources: [
        { name: "Learn Git Branching", url: "https://learngitbranching.js.org/?locale=ru_RU", type: "code" },
        { name: "Pro Git Book (ru)", url: "https://git-scm.com/book/ru/v2", type: "book" },
        { name: "GitHub Skills", url: "https://github.com/skills", type: "code" },
        { name: "Git Documentation", url: "https://git-scm.com/doc", type: "book" },
        { name: "Fireship Git (YouTube)", url: "https://www.youtube.com/watch?v=HkdAHXoRtos", type: "youtube" },
        { name: "Oh My Git! (игра)", url: "https://ohmygit.org/", type: "code" }
      ],
      projects: [
        "Создать репозиторий всех своих проектов",
        "Выложить портфолио на GitHub Pages",
        "Сделать Pull Request в Open Source проект",
        "Настроить GitHub Actions для автодеплоя"
      ]
    },
    {
      id: 5,
      title: "Frontend Фреймворки",
      duration: "6-8 недель",
      difficulty: "Средний",
      estimatedHours: 120,
      description: "Современные фреймворки ускоряют разработку и помогают создавать сложные интерактивные приложения.",
      topics: [
        {
          title: "React (популярный выбор)",
          items: [
            "JSX синтаксис и правила",
            "Компоненты: функциональные и классовые",
            "Props - передача данных между компонентами",
            "State - управление состоянием",
            "Hooks: useState, useEffect, useContext",
            "useRef, useMemo, useCallback, useReducer",
            "Custom Hooks - создание своих хуков",
            "React Router - маршрутизация (v6)",
            "Forms и controlled/uncontrolled components",
            "Lifting state up",
            "Context API - глобальное состояние",
            "Error Boundaries",
            "React.memo и оптимизация"
          ]
        },
        {
          title: "State Management",
          items: [
            "Redux Toolkit - современный Redux",
            "Zustand - простое state management",
            "Recoil - атомарное состояние",
            "Jotai - минималистичный подход",
            "Context API patterns и best practices"
          ]
        },
        {
          title: "Альтернативы React",
          items: [
            "Vue.js 3 - Composition API",
            "Angular - полноценный фреймворк",
            "Svelte - компиляция в ванильный JS",
            "Next.js - React с SSR/SSG",
            "Remix - полнофункциональный фреймворк",
            "Astro - для контента"
          ]
        }
      ],
      resources: [
        { name: "React Official Docs", url: "https://react.dev/", type: "book" },
        { name: "React Tutorial", url: "https://react.dev/learn", type: "book" },
        { name: "Scrimba React Course", url: "https://scrimba.com/learn/learnreact", type: "code" },
        { name: "Vue.js Guide", url: "https://vuejs.org/", type: "book" },
        { name: "Next.js Tutorial", url: "https://nextjs.org/learn", type: "book" },
        { name: "Codevolution (YouTube)", url: "https://www.youtube.com/@Codevolution", type: "youtube" },
        { name: "Web Dev Simplified (YouTube)", url: "https://www.youtube.com/@WebDevSimplified", type: "youtube" },
        { name: "React Patterns", url: "https://reactpatterns.com/", type: "book" }
      ],
      projects: [
        "Блог с роутингом и комментариями",
        "E-commerce витрина с корзиной",
        "Социальная сеть (упрощенная) с постами",
        "Dashboard с графиками (recharts)",
        "Real-time чат",
        "Kanban доска (Trello clone)"
      ]
    },
    {
      id: 6,
      title: "Backend - Node.js",
      duration: "6-8 недель",
      difficulty: "Средний/Продвинутый",
      estimatedHours: 130,
      description: "Серверная разработка на JavaScript. Создавайте API, работайте с базами данных, реализуйте аутентификацию.",
      topics: [
        {
          title: "Node.js основы",
          items: [
            "Что такое Node.js и Event Loop",
            "NPM и управление пакетами (package.json)",
            "Modules: CommonJS и ES Modules",
            "File System (fs) - работа с файлами",
            "Path и process модули",
            "HTTP модуль - создание сервера",
            "Express.js - веб-фреймворк",
            "Routing - маршруты и параметры",
            "Middleware - промежуточное ПО",
            "Request и Response объекты",
            "Error handling и middleware",
            "Environment variables (.env)"
          ]
        },
        {
          title: "REST API",
          items: [
            "HTTP методы: GET, POST, PUT, PATCH, DELETE",
            "Status codes: 200, 201, 400, 401, 403, 404, 500...",
            "JSON API структура и best practices",
            "CORS настройка",
            "API versioning (/api/v1/)",
            "Pagination, filtering, sorting",
            "Rate limiting",
            "API documentation (Swagger/OpenAPI)"
          ]
        },
        {
          title: "Базы данных",
          items: [
            "SQL vs NoSQL - когда что использовать",
            "MongoDB - документная БД, CRUD",
            "Mongoose ODM - схемы и модели",
            "PostgreSQL - реляционная БД",
            "Prisma ORM - современный подход",
            "MySQL/MariaDB",
            "Индексы и оптимизация запросов",
            "Связи: one-to-one, one-to-many, many-to-many",
            "Транзакции",
            "Database migrations"
          ]
        },
        {
          title: "Аутентификация и безопасность",
          items: [
            "JWT (JSON Web Tokens) - access/refresh tokens",
            "Bcrypt - хеширование паролей",
            "Session vs Token authentication",
            "OAuth 2.0 и Social Login",
            "Passport.js - стратегии аутентификации",
            "HTTPS и SSL/TLS",
            "Input validation (Joi, Zod)",
            "SQL injection и XSS защита",
            "CSRF tokens",
            "Helmet.js для безопасности заголовков"
          ]
        }
      ],
      resources: [
        { name: "Node.js Docs", url: "https://nodejs.org/en/docs/", type: "book" },
        { name: "Express.js Guide", url: "https://expressjs.com/", type: "book" },
        { name: "MongoDB University", url: "https://learn.mongodb.com/", type: "code" },
        { name: "Prisma Docs", url: "https://www.prisma.io/docs", type: "book" },
        { name: "The Net Ninja (YouTube)", url: "https://www.youtube.com/@NetNinja", type: "youtube" },
        { name: "Academind (YouTube)", url: "https://www.youtube.com/@academind", type: "youtube" },
        { name: "Node.js Best Practices", url: "https://github.com/goldbergyoni/nodebestpractices", type: "book" }
      ],
      projects: [
        "REST API для блога с auth",
        "Чат приложение (Socket.io)",
        "Система аутентификации с JWT",
        "File upload сервис (Multer)",
        "E-commerce backend с корзиной",
        "URL shortener сервис"
      ]
    },
    {
      id: 7,
      title: "Тестирование",
      duration: "2-3 недели",
      difficulty: "Средний",
      estimatedHours: 40,
      description: "Автоматическое тестирование повышает качество кода и ускоряет разработку.",
      topics: [
        {
          title: "Типы тестов",
          items: [
            "Unit тесты - тестирование функций",
            "Integration тесты - взаимодействие модулей",
            "E2E тесты - тестирование UI flow",
            "TDD - Test Driven Development",
            "BDD - Behavior Driven Development",
            "Code coverage и метрики"
          ]
        },
        {
          title: "Инструменты Frontend",
          items: [
            "Jest - фреймворк тестирования",
            "React Testing Library - тесты компонентов",
            "Vitest - быстрая альтернатива Jest",
            "Cypress - E2E тестирование",
            "Playwright - современный E2E",
            "Mock Service Worker (MSW) - моки API"
          ]
        },
        {
          title: "Инструменты Backend",
          items: [
            "Supertest - тестирование API",
            "Jest для Node.js",
            "Mocha + Chai",
            "Sinon - моки и стабы",
            "Testing databases - in-memory/test DB"
          ]
        }
      ],
      resources: [
        { name: "Jest Documentation", url: "https://jestjs.io/", type: "book" },
        { name: "Testing Library", url: "https://testing-library.com/", type: "book" },
        { name: "Cypress Docs", url: "https://docs.cypress.io/", type: "book" },
        { name: "Playwright Guide", url: "https://playwright.dev/", type: "book" },
        { name: "Kent C. Dodds Blog", url: "https://kentcdodds.com/blog", type: "book" }
      ],
      projects: [
        "Добавить unit тесты к существующим проектам",
        "Написать E2E тесты для приложения",
        "Настроить CI с автотестами",
        "Достичь 80%+ code coverage"
      ]
    },
    {
      id: 8,
      title: "Деплой и DevOps",
      duration: "2-3 недели",
      difficulty: "Средний",
      estimatedHours: 45,
      description: "Публикация приложений и автоматизация процессов разработки.",
      topics: [
        {
          title: "Хостинг платформы",
          items: [
            "Vercel - для Next.js и React (бесплатный)",
            "Netlify - JAMstack приложения",
            "Railway - для backend (Node.js, PostgreSQL)",
            "Render - универсальный хостинг",
            "Heroku - классическая PaaS",
            "AWS EC2 и Elastic Beanstalk",
            "DigitalOcean Droplets и App Platform",
            "Cloudflare Pages",
            "Firebase Hosting"
          ]
        },
        {
          title: "Контейнеризация",
          items: [
            "Docker - основы контейнеров",
            "Dockerfile - создание образов",
            "Docker Compose - multi-container apps",
            "Volumes и networking",
            "Docker Hub - registry образов",
            ".dockerignore",
            "Multi-stage builds для оптимизации"
          ]
        },
        {
          title: "CI/CD",
          items: [
            "GitHub Actions - автоматизация workflow",
            "Environment variables и secrets",
            "Automated testing в CI",
            "Deploy pipelines - staging/production",
            "GitLab CI/CD",
            "CircleCI",
            "Vercel/Netlify auto-deploy",
            "Monitoring и logging"
          ]
        }
      ],
      resources: [
        { name: "Vercel Documentation", url: "https://vercel.com/docs", type: "book" },
        { name: "Docker Get Started", url: "https://docs.docker.com/get-started/", type: "book" },
        { name: "GitHub Actions Docs", url: "https://docs.github.com/en/actions", type: "book" },
        { name: "Railway Docs", url: "https://docs.railway.app/", type: "book" },
        { name: "Fireship DevOps (YouTube)", url: "https://www.youtube.com/@Fireship", type: "youtube" },
        { name: "TechWorld with Nana", url: "https://www.youtube.com/@TechWorldwithNana", type: "youtube" }
      ],
      projects: [
        "Задеплоить все свои проекты",
        "Настроить автоматический деплой через GitHub",
        "Создать Docker образ приложения",
        "Настроить CI/CD pipeline с тестами",
        "Подключить custom domain"
      ]
    },
    {
      id: 9,
      title: "Дополнительные навыки",
      duration: "Постоянно",
      difficulty: "Различный",
      estimatedHours: 100,
      description: "Навыки, которые сделают вас более востребованным разработчиком.",
      topics: [
        {
          title: "TypeScript",
          items: [
            "Типы данных: string, number, boolean, any, unknown",
            "Интерфейсы и типы (type vs interface)",
            "Generics - универсальные типы",
            "Type inference - автовыведение типов",
            "Union и Intersection types",
            "TypeScript с React (FC, Props typing)",
            "TypeScript с Node.js и Express",
            "Utility types: Partial, Pick, Omit, Record",
            "tsconfig.json настройка"
          ]
        },
        {
          title: "Performance",
          items: [
            "Lighthouse аудит и Core Web Vitals",
            "Code splitting и lazy loading",
            "Image optimization (WebP, AVIF)",
            "Caching strategies (Browser, CDN)",
            "Minification и bundling",
            "Tree shaking",
            "Debounce и throttle",
            "Web Workers для heavy tasks",
            "Virtualization для длинных списков"
          ]
        },
        {
          title: "SEO и доступность",
          items: [
            "Meta теги и Open Graph",
            "Semantic HTML (правильные теги)",
            "ARIA атрибуты и роли",
            "Keyboard navigation",
            "Screen readers совместимость",
            "Color contrast (WCAG)",
            "Schema.org markup",
            "Sitemap и robots.txt",
            "Structured data (JSON-LD)"
          ]
        },
        {
          title: "Новые технологии",
          items: [
            "GraphQL vs REST - когда что использовать",
            "WebSockets - real-time коммуникация",
            "PWA (Progressive Web Apps)",
            "Web Components и Shadow DOM",
            "WebAssembly основы",
            "Server-Sent Events (SSE)",
            "Service Workers и offline support",
            "Web Push Notifications"
          ]
        }
      ],
      resources: [
        { name: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/", type: "book" },
        { name: "Web.dev", url: "https://web.dev/", type: "book" },
        { name: "GraphQL Tutorial", url: "https://graphql.org/learn/", type: "book" },
        { name: "PWA Guide", url: "https://web.dev/progressive-web-apps/", type: "book" },
        { name: "Total TypeScript", url: "https://www.totaltypescript.com/", type: "book" },
        { name: "A11y Project", url: "https://www.a11yproject.com/", type: "book" }
      ],
      projects: [
        "Мигрировать проект на TypeScript",
        "Создать PWA приложение",
        "Оптимизировать производительность существующего проекта",
        "Создать GraphQL API",
        "Реализовать real-time фичу с WebSockets"
      ]
    }
  ];

  const filteredData = roadmapData.filter(stage =>
    stage.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    stage.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    stage.topics.some(topic => 
      topic.items.some(item => item.toLowerCase().includes(searchTerm.toLowerCase()))
    )
  );

  const progress = Math.round((completedStages.length / roadmapData.length) * 100);
  const totalEstimatedHours = roadmapData.reduce((sum, stage) => sum + stage.estimatedHours, 0);
  const completedHours = roadmapData
    .filter(stage => completedStages.includes(stage.id))
    .reduce((sum, stage) => sum + stage.estimatedHours, 0);

  const exportProgress = () => {
    const data = {
      completed: completedStages,
      date: new Date().toISOString(),
      progress: progress,
      completedHours: completedHours,
      totalHours: totalEstimatedHours
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `webdev-progress-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const shareProgress = () => {
    const text = `🚀 Мой прогресс в изучении веб-разработки:\n📊 ${progress}% завершено (${completedStages.length}/${roadmapData.length} этапов)\n⏱️ ${completedHours}/${totalEstimatedHours} часов обучения\n\n#webdev #learning #coding`;
    if (navigator.share) {
      navigator.share({ 
        title: 'Мой прогресс в Web Development',
        text: text
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('✅ Прогресс скопирован в буфер обмена!');
    }
  };

  const resetProgress = () => {
    if (window.confirm('Вы уверены, что хотите сбросить весь прогресс?')) {
      setCompletedStages([]);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50'}`}>
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <header className="text-center mb-12 animate-fade-in">
          <div className="flex justify-between items-start mb-6">
            <div className="flex gap-2">
              <button
                onClick={exportProgress}
                className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-800 hover:bg-gray-700 text-white' : 'bg-white hover:bg-gray-100 text-gray-800 shadow-md'}`}
                title="Экспорт прогресса"
              >
                <Download size={20} />
              </button>
              <button
                onClick={shareProgress}
                className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-800 hover:bg-gray-700 text-white' : 'bg-white hover:bg-gray-100 text-gray-800 shadow-md'}`}
                title="Поделиться прогрессом"
              >
                <Share2 size={20} />
              </button>
              <button
                onClick={resetProgress}
                className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-red-900/50 hover:bg-red-900/70 text-red-300' : 'bg-red-50 hover:bg-red-100 text-red-600 shadow-md'}`}
                title="Сбросить прогресс"
              >
                <Target size={20} />
              </button>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-800 hover:bg-gray-700 text-yellow-400' : 'bg-white hover:bg-gray-100 text-gray-800 shadow-md'}`}
            >
              {darkMode ? <Sun size={24} /> : <Moon size={24} />}
            </button>
          </div>
          
          <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            🚀 Roadmap Web-разработки
          </h1>
          <p className={`text-lg sm:text-xl mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Полный путь от новичка до профессионала • {totalEstimatedHours}+ часов обучения
          </p>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 max-w-4xl mx-auto">
            <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white shadow-lg'}`}>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Trophy className="text-yellow-500" size={24} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {completedStages.length}/{roadmapData.length}
              </div>
              <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Этапов завершено
              </div>
            </div>

            <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white shadow-lg'}`}>
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingUp className="text-green-500" size={24} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {progress}%
              </div>
              <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Прогресс
              </div>
            </div>

            <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white shadow-lg'}`}>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Zap className="text-purple-500" size={24} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {completedHours}h
              </div>
              <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Часов изучено
              </div>
            </div>

            <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white shadow-lg'}`}>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Target className="text-blue-500" size={24} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {totalEstimatedHours - completedHours}h
              </div>
              <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Осталось
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className={`max-w-2xl mx-auto mb-8 p-6 rounded-2xl shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex justify-between items-center mb-3">
              <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Общий прогресс
              </span>
              <span className={`text-2xl font-bold ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                {progress}%
              </span>
            </div>
            <div className={`h-4 rounded-full overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
              <div
                className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 transition-all duration-500 ease-out relative overflow-hidden"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
              </div>
            </div>
            <p className={`mt-3 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {completedHours} из {totalEstimatedHours} часов • {roadmapData.length - completedStages.length} этапов осталось
            </p>
          </div>

          {/* Search */}
          <div className="max-w-2xl mx-auto relative">
            <Search className={`absolute left-4 top-1/2 transform -translate-y-1/2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} size={20} />
            <input
              type="text"
              placeholder="Поиск по темам, технологиям, ресурсам..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-12 pr-4 py-4 rounded-2xl shadow-lg border-2 transition-all ${
                darkMode 
                  ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-purple-500' 
                  : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-purple-500'
              } focus:outline-none focus:shadow-xl`}
            />
          </div>
        </header>

        {/* Roadmap Stages */}
        <div className="space-y-6">
          {filteredData.map((stage) => {
            const isCompleted = completedStages.includes(stage.id);
            const isExpanded = expandedStage === stage.id;

            return (
              <div
                key={stage.id}
                className={`rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl ${
                  darkMode ? 'bg-gray-800' : 'bg-white'
                } ${isCompleted ? 'ring-2 ring-green-500 ring-offset-2' : ''} ${
                  isExpanded ? 'scale-[1.02]' : ''
                }`}
              >
                {/* Stage Header */}
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <button
                      onClick={() => toggleComplete(stage.id)}
                      className="flex-shrink-0 mt-1 transition-transform hover:scale-110 active:scale-95"
                    >
                      {isCompleted ? (
                        <CheckCircle className="text-green-500" size={32} />
                      ) : (
                        <Circle className={darkMode ? 'text-gray-600' : 'text-gray-300'} size={32} />
                      )}
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                          darkMode ? 'bg-purple-900 text-purple-200' : 'bg-purple-100 text-purple-700'
                        }`}>
                          Этап {stage.id}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          darkMode ? 'bg-blue-900 text-blue-200' : 'bg-blue-100 text-blue-700'
                        }`}>
                          ⏱️ {stage.duration}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          darkMode ? 'bg-indigo-900 text-indigo-200' : 'bg-indigo-100 text-indigo-700'
                        }`}>
                          ~{stage.estimatedHours}h
                        </span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          stage.difficulty === 'Начальный' 
                            ? darkMode ? 'bg-green-900 text-green-200' : 'bg-green-100 text-green-700'
                            : stage.difficulty === 'Средний'
                            ? darkMode ? 'bg-yellow-900 text-yellow-200' : 'bg-yellow-100 text-yellow-700'
                            : darkMode ? 'bg-red-900 text-red-200' : 'bg-red-100 text-red-700'
                        }`}>
                          {stage.difficulty}
                        </span>
                      </div>

                      <h2 className={`text-2xl sm:text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {stage.title}
                      </h2>
                      <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        {stage.description}
                      </p>

                      <button
                        onClick={() => setExpandedStage(isExpanded ? null : stage.id)}
                        className={`px-6 py-2 rounded-lg font-medium transition-all hover:scale-105 active:scale-95 ${
                          darkMode 
                            ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-900/50' 
                            : 'bg-purple-500 hover:bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                        }`}
                      >
                        {isExpanded ? '▲ Свернуть' : '▼ Подробнее'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className={`border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'} p-6 space-y-6 animate-slide-down`}>
                    {/* Topics */}
                    <div>
                      <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        <Code size={24} className="text-purple-500" />
                        Что изучать
                      </h3>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {stage.topics.map((topic, idx) => (
                          <div
                            key={idx}
                            className={`p-4 rounded-xl border-l-4 transition-all hover:scale-105 ${
                              darkMode 
                                ? 'bg-gray-700 border-purple-500 hover:bg-gray-600' 
                                : 'bg-gray-50 border-purple-500 hover:bg-gray-100'
                            }`}
                          >
                            <h4 className={`font-bold mb-3 text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              {topic.title}
                            </h4>
                            <ul className="space-y-2">
                              {topic.items.map((item, itemIdx) => (
                                <li
                                  key={itemIdx}
                                  className={`text-sm flex items-start gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                                >
                                  <span className="text-purple-500 mt-0.5 font-bold">▹</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Resources */}
                    <div>
                      <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        <Book size={24} className="text-green-500" />
                        Ресурсы для изучения
                      </h3>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {stage.resources.map((resource, idx) => {
                          const Icon = resource.type === 'youtube' ? Youtube : resource.type === 'code' ? Code : Book;
                          return (
                            <a
                              key={idx}
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`flex items-center gap-3 p-4 rounded-xl transition-all hover:scale-105 hover:shadow-lg ${
                                resource.type === 'youtube'
                                  ? darkMode ? 'bg-red-900/30 hover:bg-red-900/50' : 'bg-red-50 hover:bg-red-100'
                                  : resource.type === 'code'
                                  ? darkMode ? 'bg-blue-900/30 hover:bg-blue-900/50' : 'bg-blue-50 hover:bg-blue-100'
                                  : darkMode ? 'bg-green-900/30 hover:bg-green-900/50' : 'bg-green-50 hover:bg-green-100'
                              }`}
                            >
                              <Icon 
                                size={24} 
                                className={
                                  resource.type === 'youtube'
                                    ? 'text-red-500 flex-shrink-0'
                                    : resource.type === 'code'
                                    ? 'text-blue-500 flex-shrink-0'
                                    : 'text-green-500 flex-shrink-0'
                                }
                              />
                              <div className="flex-1 min-w-0">
                                <div className={`font-medium truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                  {resource.name}
                                </div>
                              </div>
                              <ExternalLink size={16} className={`${darkMode ? 'text-gray-400' : 'text-gray-500'} flex-shrink-0`} />
                            </a>
                          );
                        })}
                      </div>
                    </div>

                    {/* Project Ideas */}
                    {stage.projects && (
                      <div>
                        <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          <span className="text-2xl">💡</span>
                          Идеи для проектов
                        </h3>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {stage.projects.map((project, idx) => (
                            <div
                              key={idx}
                              className={`p-4 rounded-xl transition-all hover:scale-105 ${
                                darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100'
                              }`}
                            >
                              <div className={`flex items-start gap-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                                <span className="text-xl flex-shrink-0">✓</span>
                                <span className="font-medium">{project}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* No results */}
        {filteredData.length === 0 && (
          <div className={`text-center py-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            <Search size={48} className="mx-auto mb-4 opacity-50" />
            <p className="text-xl">Ничего не найдено</p>
            <p className="text-sm mt-2">Попробуйте изменить поисковый запрос</p>
          </div>
        )}

        {/* Tips Section */}
        <div className={`mt-12 p-8 rounded-2xl shadow-xl ${
          darkMode ? 'bg-gradient-to-r from-yellow-900/30 to-orange-900/30 border-2 border-yellow-700' : 'bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200'
        }`}>
          <h2 className={`text-2xl font-bold mb-6 flex items-center gap-2 ${darkMode ? 'text-yellow-200' : 'text-yellow-800'}`}>
            💡 Советы для успешного обучения
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className={`p-5 rounded-xl transition-all hover:scale-105 ${darkMode ? 'bg-gray-800/50' : 'bg-white/70 shadow-md'}`}>
              <h3 className={`font-bold mb-2 text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                1. Практика важнее теории
              </h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Создавайте реальные проекты после каждого этапа. Coding challenges на LeetCode, Codewars, HackerRank помогут закрепить знания.
              </p>
            </div>
            <div className={`p-5 rounded-xl transition-all hover:scale-105 ${darkMode ? 'bg-gray-800/50' : 'bg-white/70 shadow-md'}`}>
              <h3 className={`font-bold mb-2 text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                2. Не спешите
              </h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Лучше хорошо изучить основы, чем поверхностно все подряд. Глубокое понимание важнее широкого, но поверхностного охвата.
              </p>
            </div>
            <div className={`p-5 rounded-xl transition-all hover:scale-105 ${darkMode ? 'bg-gray-800/50' : 'bg-white/70 shadow-md'}`}>
              <h3 className={`font-bold mb-2 text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                3. Изучайте чужой код
              </h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                GitHub - ваш друг. Смотрите популярные репозитории, анализируйте code style, участвуйте в Open Source проектах.
              </p>
            </div>
            <div className={`p-5 rounded-xl transition-all hover:scale-105 ${darkMode ? 'bg-gray-800/50' : 'bg-white/70 shadow-md'}`}>
              <h3 className={`font-bold mb-2 text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                4. Портфолио решает
              </h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                3-5 качественных проектов с чистым кодом и документацией лучше 20 простых. Деплойте на GitHub Pages/Vercel/Netlify.
              </p>
            </div>
            <div className={`p-5 rounded-xl transition-all hover:scale-105 ${darkMode ? 'bg-gray-800/50' : 'bg-white/70 shadow-md'}`}>
              <h3 className={`font-bold mb-2 text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                5. Сообщество
              </h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Discord серверы, Stack Overflow, Reddit r/webdev, Telegram каналы. Не бойтесь задавать вопросы и помогать другим!
              </p>
            </div>
            <div className={`p-5 rounded-xl transition-all hover:scale-105 ${darkMode ? 'bg-gray-800/50' : 'bg-white/70 shadow-md'}`}>
              <h3 className={`font-bold mb-2 text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                6. Документация - лучший учитель
              </h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                MDN, официальные доки - лучшие источники. YouTube хорош для начала и визуального обучения, но документация дает глубину понимания.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className={`mt-12 text-center pb-8 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          <div className="mb-4">
            <p className="text-lg font-semibold mb-2">
              Создано с ❤️ для начинающих разработчиков
            </p>
            <p className="text-sm mb-4">
              Помните: каждый эксперт когда-то был новичком. Главное - не останавливаться! 🚀
            </p>
          </div>
          <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full ${
            darkMode ? 'bg-gray-800' : 'bg-gray-100'
          }`}>
            <span className="text-sm">Версия 2.0 • Обновлено {new Date().toLocaleDateString('ru-RU')}</span>
          </div>
        </footer>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-down {
          from {
            opacity: 0;
            max-height: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            max-height: 10000px;
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .animate-slide-down {
          animation: slide-down 0.4s ease-out;
        }

        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}