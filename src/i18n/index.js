import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      nav: {
        menu: 'Menu',
        daily: 'Daily Menu',
        highlights: 'Highlights',
        contact: 'Contact',
        book: 'Book a Table',
      },
      hero: {
        eyebrow: 'Stara Zagora · Est. 2018',
        line1: 'Mediterranean Soul.',
        line2: 'Premium Grill.',
        subtitle:
          'Where Iberian fire meets Balkan spirit. House-crafted sangria, BBQ platters on hot iron plates, and a Rambla Salad you will not forget.',
        cta: 'Book a Table',
        ctaSecondary: 'Explore Menu',
        scroll: 'Scroll to explore',
      },
      daily: {
        eyebrow: "Today's Special",
        title: "Today's Lunch Menu",
        subtitle: 'Fresh ingredients. Crafted daily. Updated every morning on Facebook.',
        igHandle: '@ramblastarazagora',
        igCta: 'View on Instagram',
        placeholder:
          'Replace this block with your SnapWidget or Elfsight Instagram Feed embed code.',
        note: 'Embed your Instagram / Facebook feed widget below — no backend required.',
      },
      highlights: {
        eyebrow: 'Curated Selection',
        title: 'Menu Highlights',
        subtitle: 'From the tapas bar to the open flame — a journey across the Mediterranean.',
        tapas: 'Tapas & Salads',
        grill: 'The Grill',
        bar: 'Bar & Desserts',
        tag: {
          chefs: "Chef's Pick",
          signature: 'Signature',
          special: 'House Special',
        },
      },
      footer: {
        tagline: 'Mediterranean Soul. Premium Grill.',
        address: 'ul. "Tsar Ivan Asen II" 64',
        city: 'Stara Zagora 6000, Bulgaria',
        phone: '+359 899 856 080',
        email: 'rambla_stz@abv.bg',
        hours: 'Mon – Sat · 11:00 – 23:00',
        sunday: 'Sunday · Closed',
        followUs: 'Follow Us',
        rights: '© 2026 Rambla Bar & Grill. All rights reserved.',
        links: {
          menu: 'Full Menu',
          reservations: 'Reservations',
          about: 'About',
          contact: 'Contact',
        },
      },
      fab: {
        label: 'Reserve via WhatsApp',
        message: "Hello! I'd like to make a reservation at Rambla Bar & Grill in Stara Zagora.",
      },
      menu: {
        items: {
          ramblaSalad: {
            name: 'Rambla Salad',
            desc: 'Tomato, roasted peppers, baked white cheese, crispy bacon, egg, fresh lettuce & house-fried pârlenika bread. Our signature.',
          },
          patatasBravas: {
            name: 'Patatas Bravas',
            desc: 'Crispy golden potatoes served with house garlic sauce. Spanish-style tapas favourite.',
          },
          nachos: {
            name: 'Loaded Nachos',
            desc: 'Tortilla chips, guacamole, pico de gallo, sour cream & pickled jalapeños.',
          },
          bbqPlatter: {
            name: 'BBQ Platter',
            desc: 'A selection of 6 grilled meats served on a sizzling cast-iron plate with roasted vegetables and house sauces.',
          },
          fajitas: {
            name: 'Fajitas (500 g)',
            desc: 'Sizzling strip-cut beef & chicken, bell peppers, onion, warm tortillas, sour cream and salsa.',
          },
          paella: {
            name: 'Paella Valenciana',
            desc: 'Traditional Spanish rice with saffron, chicken, seafood, chorizo and roasted peppers.',
          },
          sangria: {
            name: 'Sangria Pitcher (1 L)',
            desc: 'House-infused red wine sangria — seasonal fruits, Spanish brandy, cinnamon, served chilled.',
          },
          cremaCatalana: {
            name: 'Crema Catalana',
            desc: 'Classic Spanish burnt cream custard with caramelised sugar crust. A house staple.',
          },
          cocktails: {
            name: 'Craft Cocktails',
            desc: 'Rotating seasonal menu by our mixologists. Ask your server for today\'s selection.',
          },
        },
      },
    },
  },
  bg: {
    translation: {
      nav: {
        menu: 'Меню',
        daily: 'Дневно Меню',
        highlights: 'Специалитети',
        contact: 'Контакт',
        book: 'Резервация',
      },
      hero: {
        eyebrow: 'Стара Загора · Осн. 2018',
        line1: 'Средиземноморска Душа.',
        line2: 'Премиум Грил.',
        subtitle:
          'Там, където иберийският огън среща балканския дух. Домашна сангрия, BBQ плата на горещи метални плочи и незабравима Салата „Рамбла".',
        cta: 'Резервирай Маса',
        ctaSecondary: 'Разгледай Менюто',
        scroll: 'Превъртете надолу',
      },
      daily: {
        eyebrow: 'Специалитет на Деня',
        title: 'Дневно Обедно Меню',
        subtitle:
          'Пресни продукти. Приготвено ежедневно. Обновява се всяка сутрин във Facebook.',
        igHandle: '@ramblastarazagora',
        igCta: 'Виж в Instagram',
        placeholder:
          'Заменете с кода за вграждане на SnapWidget или Elfsight Instagram Feed.',
        note: 'Вградете своя Instagram / Facebook фийд уиджет тук — не е необходим бекенд.',
      },
      highlights: {
        eyebrow: 'Подбрана Селекция',
        title: 'Специалитети от Менюто',
        subtitle: 'От тапас бара до открития пламък — пътешествие из Средиземноморието.',
        tapas: 'Тапас и Салати',
        grill: 'Грилът',
        bar: 'Бар и Десерти',
        tag: {
          chefs: 'Избор на Готвача',
          signature: 'Фирмено',
          special: 'Специалитет',
        },
      },
      footer: {
        tagline: 'Средиземноморска Душа. Премиум Грил.',
        address: 'ул. „Цар Иван Асен II" 64',
        city: 'Стара Загора 6000, България',
        phone: '+359 899 856 080',
        email: 'rambla_stz@abv.bg',
        hours: 'Пон – Съб · 11:00 – 23:00',
        sunday: 'Неделя · Почивен ден',
        followUs: 'Последвайте Ни',
        rights: '© 2026 Rambla Bar & Grill. Всички права запазени.',
        links: {
          menu: 'Пълно Меню',
          reservations: 'Резервации',
          about: 'За Нас',
          contact: 'Контакт',
        },
      },
      fab: {
        label: 'Резервация чрез WhatsApp',
        message: 'Здравейте! Искам да направя резервация в Rambla Bar & Grill, Стара Загора.',
      },
      menu: {
        items: {
          ramblaSalad: {
            name: 'Салата „Рамбла"',
            desc: 'Домат, пържени чушки, запечено сирене, бекон, яйце, зелена салата и домашна пърленка. Нашият фирмен специалитет.',
          },
          patatasBravas: {
            name: 'Картофки Бравас',
            desc: 'Хрупкави пържени картофки с домашен чесново-сметанов сос. Испански тапас класик.',
          },
          nachos: {
            name: 'Начос с Топинги',
            desc: 'Тортила чипс, гуакамоле, пико де гайо, заквасена сметана и мариновано халапеньо.',
          },
          bbqPlatter: {
            name: 'BBQ Плато',
            desc: 'Селекция от 6 вида скара, поднесена на горещи метални плочи с печени зеленчуци и домашни сосове.',
          },
          fajitas: {
            name: 'Фахитас (500 г)',
            desc: 'Пържено говеждо и пилешко на ленти, чушки, лук, топли тортили, заквасена сметана и салса.',
          },
          paella: {
            name: 'Паеля Валенсиана',
            desc: 'Традиционен испански ориз с шафран, пиле, морски дарове, чоризо и печени чушки.',
          },
          sangria: {
            name: 'Сангрия Кана (1 л)',
            desc: 'Домашна инфузирана червена сангрия — сезонни плодове, испански бренди, канела, поднесена студена.',
          },
          cremaCatalana: {
            name: 'Крем Каталана',
            desc: 'Класически испански крем брюле с карамелизирана захарна коричка. Постоянен фаворит.',
          },
          cocktails: {
            name: 'Авторски Коктейли',
            desc: 'Ротиращо сезонно меню от нашите миксолози. Попитайте сервитьора за днешната селекция.',
          },
        },
      },
    },
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n
