// The reading list on the "Start here" page, in the order it is read: why it
// matters, going deeper, a course, getting involved. Titles stay in English
// unless the thing itself exists in Russian; `ru` marks those that do.

import type { Lang } from "./i18n";

type Text = Record<Lang, string>;

export type Resource = {
  title: Text;
  url: string;
  kind: Text;
  note: Text;
  ru?: boolean;
};

export type Section = { id: string; title: Text; items: Resource[] };

const same = (s: string): Text => ({ en: s, ru: s });

const KIND = {
  site: { en: "Site", ru: "Сайт" },
  statement: { en: "Statement", ru: "Заявление" },
  video: { en: "Videos", ru: "Видео" },
  scenario: { en: "Scenario", ru: "Сценарий" },
  book: { en: "Book", ru: "Книга" },
  report: { en: "Report", ru: "Доклад" },
  course: { en: "Course", ru: "Курс" },
  guide: { en: "Guide", ru: "Гайд" },
  jobs: { en: "Jobs", ru: "Вакансии" },
  map: { en: "Map", ru: "Карта" },
} satisfies Record<string, Text>;

export const SECTIONS: Section[] = [
  {
    id: "why",
    title: { en: "Why it matters", ru: "Почему это важно" },
    items: [
      {
        title: same("AI Safety FAQ"),
        url: "https://aisafety.info/",
        kind: KIND.site,
        note: {
          en: "Plain answers to the questions everyone asks first.",
          ru: "Простые ответы на вопросы, которые все задают первыми.",
        },
      },
      {
        title: same("Statement on AI Risk"),
        url: "https://safe.ai/work/statement-on-ai-risk",
        kind: KIND.statement,
        note: {
          en: "One sentence, signed by the field’s leading researchers and lab heads.",
          ru: "Одно предложение, подписанное ведущими исследователями и главами лабораторий.",
        },
      },
      {
        title: same("Robert Miles"),
        url: "https://www.youtube.com/@RobertMilesAI",
        kind: KIND.video,
        note: {
          en: "The clearest explanations of the alignment problem on YouTube.",
          ru: "Самые понятные объяснения проблемы согласования (alignment) на YouTube.",
        },
      },
      {
        title: same("AI 2027"),
        url: "https://ai-2027.com/",
        kind: KIND.scenario,
        note: {
          en: "A concrete, month-by-month picture of how the next few years could go.",
          ru: "Конкретная картина того, как могут пройти ближайшие годы, месяц за месяцем.",
        },
      },
      {
        title: same("AI 2040: Plan A"),
        url: "https://ai-2040.com/",
        kind: KIND.scenario,
        note: {
          en: "The same team’s follow-up, a plan rather than a forecast: the US and China slow the race so that superintelligence waits until 2040.",
          ru: "Продолжение от той же команды, уже не прогноз, а план: США и Китай замедляют гонку, чтобы сверхинтеллект появился не раньше 2040 года.",
        },
      },
    ],
  },
  {
    id: "deeper",
    title: { en: "Go deeper", ru: "Глубже" },
    items: [
      {
        title: { en: "Human Compatible, Stuart Russell", ru: "Стюарт Рассел, «Совместимость»" },
        url: "https://people.eecs.berkeley.edu/~russell/hc.html",
        kind: KIND.book,
        note: {
          en: "The best single book on the problem, by a co-author of the standard AI textbook.",
          ru: "Лучшая книга о проблеме, от соавтора главного учебника по ИИ.",
        },
        ru: true,
      },
      {
        title: { en: "Superintelligence, Nick Bostrom", ru: "Ник Бостром, «Искусственный интеллект. Этапы. Угрозы. Стратегии»" },
        url: "https://nickbostrom.com/superintelligence",
        kind: KIND.book,
        note: {
          en: "The book that started the field’s serious study, still worth reading.",
          ru: "Книга, с которой началось серьёзное изучение темы. Читать до сих пор стоит.",
        },
        ru: true,
      },
      {
        title: same("The Alignment Problem, Brian Christian"),
        url: "https://brianchristian.org/the-alignment-problem/",
        kind: KIND.book,
        note: {
          en: "The field told through its history and the people in it.",
          ru: "История области и людей, которые в ней работают.",
        },
      },
      {
        title: same("If Anyone Builds It, Everyone Dies, Eliezer Yudkowsky and Nate Soares"),
        url: "https://ifanyonebuildsit.com/",
        kind: KIND.book,
        note: {
          en: "The strongest version of the case for worry.",
          ru: "Самая сильная версия аргумента о том, почему стоит беспокоиться.",
        },
      },
      {
        title: same("International AI Safety Report"),
        url: "https://internationalaisafetyreport.org/",
        kind: KIND.report,
        note: {
          en: "The science of AI risk, led by Yoshua Bengio and backed by some thirty governments.",
          ru: "Наука о рисках ИИ под руководством Йошуа Бенжио, при поддержке около тридцати правительств.",
        },
      },
    ],
  },
  {
    id: "courses",
    title: { en: "Take a course", ru: "Пройти курс" },
    items: [
      {
        title: same("BlueDot Impact"),
        url: "https://bluedot.org/",
        kind: KIND.course,
        note: {
          en: "Free courses in small groups, on alignment and on governance. The usual next step.",
          ru: "Бесплатные курсы в небольших группах, по согласованию и по регулированию. Обычный следующий шаг.",
        },
      },
      {
        title: same("ARENA"),
        url: "https://www.arena.education/",
        kind: KIND.course,
        note: {
          en: "Hands-on technical material, for people who write code.",
          ru: "Практические технические материалы, для тех, кто пишет код.",
        },
      },
    ],
  },
  {
    id: "involved",
    title: { en: "Get involved", ru: "Как включиться" },
    items: [
      {
        title: same("80,000 Hours: risks from AI"),
        url: "https://80000hours.org/problem-profiles/artificial-intelligence/",
        kind: KIND.guide,
        note: {
          en: "Why this could be the most useful thing to work on, and how to start.",
          ru: "Почему это может быть самым полезным делом и как начать.",
        },
      },
      {
        title: same("80,000 Hours job board"),
        url: "https://jobs.80000hours.org/",
        kind: KIND.jobs,
        note: {
          en: "Open roles in AI safety, many of them remote.",
          ru: "Открытые вакансии в безопасности ИИ, многие удалённые.",
        },
      },
      {
        title: same("AISafety.com"),
        url: "https://www.aisafety.com/",
        kind: KIND.map,
        note: {
          en: "A map of the field: courses, events, funding and communities.",
          ru: "Карта области: курсы, события, финансирование и сообщества.",
        },
      },
    ],
  },
];
