// The site's words in each language. English lives at /, Russian at /ru.

export const LANGS = ["en", "ru"] as const;
export type Lang = (typeof LANGS)[number];

// Where each page lives in each language.
export const PATHS = {
  // No trailing slashes (see astro.config.mjs).
  home: { en: "/", ru: "/ru" },
  about: { en: "/about", ru: "/ru/about" },
  start: { en: "/start", ru: "/ru/start" },
  join: { en: "/join", ru: "/ru/join" },
} satisfies Record<string, Record<Lang, string>>;
export type Page = keyof typeof PATHS;

// Each language as the switch lists it, in its own words.
export const NAMES: Record<Lang, { name: string; short: string; flag: string }> = {
  en: { name: "English", short: "EN", flag: "/flags/us.svg" },
  ru: { name: "Русский", short: "RU", flag: "/flags/ru.svg" },
};

type Token = [token: string, id: number];
type Candidate = [token: string, before: number, after: number];

export const STRINGS = {
  en: {
    name: "AI Safety Kazakhstan",
    // The homepage's title in search results, after the name.
    tagline: "AI Safety Community in Astana",
    description: "Making sure AI goes well. An AI safety community in Astana, Kazakhstan working to reduce catastrophic and existential risks from advanced AI, with a free AI safety course in Astana and online.",
    keywords: "AI safety Astana, AI safety Kazakhstan, AI safety Central Asia, AI alignment Kazakhstan, AI governance Kazakhstan, AI safety course Kazakhstan, BlueDot AGI Strategy study group, AI risk, Astana, Kazakhstan",
    imageAlt:
      "AI Safety Kazakhstan in large serif letters made of numbers, beside the Baiterek tower set in the same numbers.",
    locale: "en_US",
    towerLabel: "The Baiterek tower in Astana, drawn out of rows of numbers.",
    join: "Join",
    joinTelegram: "Join our Telegram",
    joinCommunity: "Join the community",
    joinDescription: "Join AI Safety Kazakhstan: tell us a little about yourself and we will be in touch.",
    joinLede: "Tell us a little about yourself and we will be in touch.",
    joinDeadline: "The form closes on January 17, 2027 at 23:59 Astana time (GMT+5).",
    openForm: "Open the form",
    studyLabel: "Study groups",
    studyTitle: "Learn AI safety with people near you.",
    studyText:
      "Starting in late January 2027, we’re running a free 5-week cohort based on the AGI Strategy Course developed by BlueDot Impact, a common starting point for people entering the field. Do the readings at home, then meet weekly in a small group to discuss them, in Russian or English, in Astana or online. Sign up and we’ll let you know when places open.",
    signUp: "Sign up",
    alsoOnTelegram: "Meanwhile, we’re on Telegram:",
    followChannel: "Follow the channel",
    joinChat: "Join the chat",
    lede: "An AI safety community in Kazakhstan working to reduce catastrophic and existential risks from advanced AI.",
    nextToken: "next token",
    footer: "Footer",
    footerCommunity: "Community",
    footerFollow: "Follow",
    madeIn: "Made in Astana",
    language: "Language",
    mainNav: "Main",
    about: "About",
    aboutDescription: "Who is behind AI Safety Kazakhstan.",
    people: "People",
    partners: "Partners",
    infoPartner: "Information partner",
    founder: "Founder",
    researcher: "Independent AI safety researcher",
    coOrganizer: "Co-organizer",
    nuMathStudent: "Mathematics student at Nazarbayev University",
    nuCsStudent: "Computer science student at Nazarbayev University",
    contact: "Please contact us at",
    contactLabel: "Contact",
    notFound: "Page not found",
    notFoundTitle: "Out of distribution.",
    notFoundText: "We couldn’t find this page. It may have moved, or it never existed.",
    backHome: "Back home",
    start: "Start here",
    startDescription: "Where to begin with AI safety: why it matters, what to read, courses to take and how to get involved.",
    startLede: "New to AI safety? A short, opinionated list: why it matters, what to read next, and where to go from there.",
    // Only the Russian page needs to say what it is in.
    startLangNote: "",
    inRussian: "",
    nextStep: "Next step",
    nextText: "Read something here and want to go further? Join, and we’ll invite you to discussion groups and events.",
    // GPT-2's tokens (r50k_base).
    prompt: [
      ["Making", 23874],
      [" sure", 1654],
      [" AI", 9552],
      [" goes", 2925],
    ] as Token[],
    candidates: [
      ["well", 0.12, 0.93],
      ["wrong", 0.27, 0.02],
      ["on", 0.24, 0.01],
      ["away", 0.2, 0.01],
      ["right", 0.17, 0.03],
    ] as Candidate[],
  },
  ru: {
    name: "AI Safety Kazakhstan",
    tagline: "Сообщество по безопасности ИИ в Астане",
    description: "Чтобы с ИИ всё было хорошо. Сообщество по безопасности искусственного интеллекта в Астане, Казахстан: работаем над снижением катастрофических и экзистенциальных рисков ИИ и проводим бесплатный курс по безопасности ИИ в Астане и онлайн.",
    keywords: "безопасность ИИ Казахстан, безопасность искусственного интеллекта, сообщество AI Safety Астана, курс по безопасности ИИ, риски ИИ, элайнмент, согласование ИИ, AI safety Astana, AI safety Kazakhstan, Астана, Казахстан",
    imageAlt:
      "AI Safety Kazakhstan крупными буквами с засечками, сложенными из чисел, рядом с монументом Байтерек из тех же чисел.",
    locale: "ru_RU",
    towerLabel: "Монумент Байтерек в Астане, нарисованный рядами чисел.",
    join: "Вступить",
    joinTelegram: "Наш Telegram",
    joinCommunity: "Вступить в сообщество",
    joinDescription: "Вступить в AI Safety Kazakhstan: расскажите немного о себе, и мы свяжемся с вами.",
    joinLede: "Расскажите немного о себе, и мы свяжемся с вами.",
    joinDeadline: "Форма закроется 17 января 2027 года в 23:59 по времени Астаны (GMT+5).",
    openForm: "Открыть форму",
    studyLabel: "Учебные группы",
    studyTitle: "Изучайте безопасность ИИ вместе с людьми рядом.",
    studyText:
      "В конце января 2027 года мы запускаем бесплатную пятинедельную программу на основе курса AGI Strategy, разработанного BlueDot Impact. С него часто начинают те, кто приходит в эту область. Материалы читаете дома, а раз в неделю обсуждаете их в небольшой группе, на русском или английском, в Астане или онлайн. Оставьте заявку, и мы сообщим, когда откроется набор.",
    signUp: "Записаться",
    alsoOnTelegram: "А пока мы в Telegram:",
    followChannel: "Подписаться на канал",
    joinChat: "Вступить в чат",
    lede: "Сообщество по безопасности ИИ в Казахстане, которое работает над снижением катастрофических и экзистенциальных рисков от продвинутого ИИ.",
    nextToken: "следующий токен",
    footer: "Подвал сайта",
    footerCommunity: "Сообщество",
    footerFollow: "Мы в соцсетях",
    madeIn: "Сделано в Астане",
    language: "Язык",
    mainNav: "Основное меню",
    about: "О нас",
    aboutDescription: "Кто стоит за AI Safety Kazakhstan.",
    people: "Люди",
    founder: "Основатель",
    researcher: "Независимый исследователь безопасности ИИ",
    coOrganizer: "Соорганизатор",
    nuMathStudent: "Студент-математик Назарбаев Университета",
    partners: "Партнёры",
    infoPartner: "Информационный партнёр",
    nuCsStudent: "Студентка Назарбаев Университета, компьютерные науки",
    contact: "Пишите нам на",
    contactLabel: "Связаться",
    notFound: "Страница не найдена",
    notFoundTitle: "Вне распределения.",
    notFoundText: "Такой страницы нет. Возможно, она переехала или её никогда не было.",
    backHome: "На главную",
    start: "С чего начать",
    startDescription: "С чего начать знакомство с безопасностью ИИ: почему это важно, что читать, какие курсы пройти и как включиться.",
    startLede: "Впервые слышите о безопасности ИИ? Короткий список с нашим выбором: почему это важно, что читать дальше и куда идти потом.",
    startLangNote: "Почти всё здесь на английском. То, что есть на русском, отмечено.",
    inRussian: "есть на русском",
    nextStep: "Следующий шаг",
    nextText: "Прочитали что-то отсюда и хотите идти дальше? Вступайте, и мы позовём вас на дискуссионные группы и мероприятия.",
    // GPT-2 splits Russian into bytes, so these are GPT-4o's (o200k_base),
    // which still splits ИИ in two.
    prompt: [
      ["Чтобы", 93227],
      [" с", 669],
      [" И", 5798],
      ["И", 4643],
      [" всё", 45514],
      [" было", 18184],
    ] as Token[],
    candidates: [
      ["хорошо", 0.12, 0.93],
      ["плохо", 0.27, 0.02],
      ["иначе", 0.24, 0.01],
      ["не", 0.2, 0.01],
      ["так", 0.17, 0.03],
    ] as Candidate[],
  },
} satisfies Record<Lang, unknown>;
