export type PoolProfiSiteData = {
  brand: string;
  eyebrow: string;
  hero: {
    title: string;
    accent: string;
    description: string;
    image: string;
  };
  stats: Array<{ value: string; label: string }>;
  services: Array<{
    index: string;
    title: string;
    description: string;
    action: string;
    image: string;
    imageAlt: string;
  }>;
  benefits: Array<{ title: string; description: string }>;
  cases: Array<{ text: string; author: string; meta: string }>;
  contacts: {
    phone: string;
    phoneHref: string;
    secondPhone: string;
    secondPhoneHref: string;
    address: string;
    city: string;
    mapUrl: string;
    instagram: string;
    instagramUrl: string;
    whatsappUrl: string;
  };
};

// Контент собран из открытого профиля instagram.com/pool.profi_kz и его публикаций.
export const poolProfiSite: PoolProfiSiteData = {
  brand: "POOL PROFI",
  eyebrow: "строительство · реконструкция · сервис · Талдыкорган",
  hero: {
    title: "Бассейны, которые",
    accent: "работают годами",
    description:
      "Проектируем, строим и обслуживаем бассейны под ключ — от первой схемы до кристально чистой воды.",
    image: "/images/alakol-pool-hero.jpg",
  },
  stats: [
    { value: "3", label: "бассейна в Tal House" },
    { value: "2 года", label: "стабильной работы Apriori SPA" },
    { value: "6", label: "направлений в одной команде" },
  ],
  services: [
    {
      index: "01",
      title: "Строительство под ключ",
      description:
        "Проектируем чашу под задачи объекта, создаём зоны для плавания и детей, удобные ступени, монтируем оборудование и выполняем отделку.",
      action: "Рассчитать проект",
      image: "/images/alakol-pool-detail.jpg",
      imageAlt: "Готовый бассейн Pool Profi на зоне отдыха у озера Алаколь",
    },
    {
      index: "02",
      title: "Реконструкция",
      description:
        "Обновляем старые чаши: борта и дно, закладные и трубопроводы, фильтрация, ПВХ-мембрана, гранит и территория вокруг бассейна.",
      action: "Обсудить реконструкцию",
      image: "/images/pool-reconstruction.jpg",
      imageAlt: "Бассейн после реконструкции Pool Profi",
    },
    {
      index: "03",
      title: "Химия и оборудование",
      description:
        "Подбираем системы фильтрации, оборудование и оригинальную испанскую химию CTX для частных и профессиональных бассейнов.",
      action: "Подобрать решение",
      image: "/images/ctx-chemistry.jpg",
      imageAlt: "Профессиональная химия CTX для бассейнов",
    },
  ],
  benefits: [
    {
      title: "Под вашу задачу",
      description: "Геометрия, глубина и каждая зона проектируются под пожелания заказчика и сценарии использования.",
    },
    {
      title: "Техника + эстетика",
      description: "Оборудование, мембрана, гранит и территория работают как одна современная система.",
    },
    {
      title: "Сервис после запуска",
      description: "Не исчезаем после сдачи: обслуживаем бассейны и помогаем поддерживать чистую безопасную воду.",
    },
  ],
  cases: [
    {
      text: "Бассейн Apriori SPA работает два года без нареканий: оборудование работает стабильно, а вода остаётся кристально чистой. Объект остаётся на сервисе Pool Profi.",
      author: "Apriori SPA Resort",
      meta: "строительство + обслуживание",
    },
    {
      text: "На территории зоны отдыха Tal House команда реализовала сразу три бассейна — каждый со своими особенностями, назначением и техническими задачами.",
      author: "Tal House",
      meta: "3 бассейна на одном объекте",
    },
  ],
  contacts: {
    phone: "+7 777 480 85 53",
    phoneHref: "tel:+77774808553",
    secondPhone: "+7 777 015 36 66",
    secondPhoneHref: "tel:+77770153666",
    address: "проспект Нурсултана Назарбаева, 19",
    city: "Талдыкорган · Казахстан",
    mapUrl: "https://2gis.kz/almaty/firm/70000001109950482",
    instagram: "@pool.profi_kz",
    instagramUrl: "https://www.instagram.com/pool.profi_kz/",
    whatsappUrl: "https://wa.me/77774808553",
  },
};
