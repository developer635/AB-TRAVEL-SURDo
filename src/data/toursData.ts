import { Tour } from '../types';

export const toursData: Tour[] = [
  {
    id: 'khiva-ichan-qala-1day',
    title: {
      uz: "Xiva va Ichan-Qal'a",
      ru: "Хива и Ичан-Кала",
      en: "Khiva and Ichan-Kala"
    },
    category: {
      uz: "Tarixiy obidalar",
      ru: "Исторические",
      en: "Historical"
    },
    description: {
      uz: "Ichan-Qal'aning betakror arxitekturasi, Kalta Minor va Ko'hna Ark bo'ylab qulay surdo-ekskursiya.",
      ru: "Уникальная архитектура Ичан-Калы, минарет Кальта-Минар и Куня-Арк с сурдогидом.",
      en: "The marvelous open-air fortress of Ichan-Kala, Kalta Minor and Kunya-Ark with full sign guidance."
    },
    duration: {
      uz: "1 kun",
      ru: "1 день",
      en: "1 day"
    },
    location: {
      uz: "Xiva",
      ru: "Хива",
      en: "Khiva"
    },
    price: 95,
    priceFormatted: {
      uz: "1 200 000 so'm",
      ru: "1 200 000 сум",
      en: "$95"
    },
    rating: 4.95,
    reviewsCount: 142,
    image: "/assets/tours/tour-khiva.jpg",
    badge: {
      uz: "Ommabop",
      ru: "Хит",
      en: "Popular"
    },
    accessibilityFeatures: {
      surdoGuide: true,
      visualAlerts: true,
      wheelchairAccessible: true,
      subtitlesAvailable: true,
      easyTransport: true,
    },
    highlights: {
      uz: [
        "Ichan-Qal'a ichida shaxsiy surdo-gid hamrohligi",
        "Aravachalar uchun qulay panduslar va tekis yo'laklar",
        "Tarixiy me'morchilik bo'yicha vizual planshetlar",
        "Xiva milliy hunarmandchiligi bo'yicha vizual master-klass",
      ],
      ru: [
        "Персональный сурдогид в Ичан-Кале",
        "Безбарьерные тропы и пандусы для колясок",
        "Информационные планшеты с жестовым языком",
        "Визуальный мастер-класс по ремеслам",
      ],
      en: [
        "Personal sign-language guide in Ichan-Kala",
        "Step-free paths and ramps for wheelchair access",
        "Tablets with sign language video descriptions",
        "Hands-on visual artisan masterclass",
      ]
    },
    itinerary: [
      {
        day: 1,
        title: {
          uz: "Ichan-Qal'a qal'a shahri bo'ylab sayohat",
          ru: "Экскурсия по крепости Ичан-Кала",
          en: "Full Day Ichan-Kala Citadel Tour"
        },
        desc: {
          uz: "Kalta Minor, Juma masjidi, Toshhovli saroyi va hunarmandlar ustaxonasida imo-ishorali ekskursiya.",
          ru: "Кальта-Минар, Джума-мечеть, дворец Таш-Хаули и мастерские ремесленников с сурдопереводом.",
          en: "Kalta Minor, Juma Mosque with 218 carved pillars, Tash-Khauli palace and craft studios."
        }
      }
    ],
    signLanguageVideoAvailable: true,
  },
  {
    id: 'xorazm-ichan-qala-2days',
    title: {
      uz: "Xorazm va Ichan-Qal'a",
      ru: "Хорезм и Ичан-Кала",
      en: "Khorezm and Ichan-Kala"
    },
    category: {
      uz: "Tarixiy obidalar",
      ru: "Исторические",
      en: "Historical"
    },
    description: {
      uz: "Qadimiy Xorazm sivilizatsiyasi, sahro qal'alari va Ichan-Qal'aning sehrli kechalari. Professional surdo-hamrohlik.",
      ru: "Древнейшая цивилизация Хорезма, пустынные крепости и волшебная вечерняя Хива с сурдогидом.",
      en: "Ancient Khorezm civilizations, desert citadels, and enchanting evenings in Khiva with licensed sign interpreters."
    },
    duration: {
      uz: "2 kun",
      ru: "2 дня",
      en: "2 days"
    },
    location: {
      uz: "Xorazm",
      ru: "Хорезм",
      en: "Khorezm"
    },
    price: 200,
    priceFormatted: {
      uz: "2 500 000 so'm",
      ru: "2 500 000 сум",
      en: "$200"
    },
    rating: 4.98,
    reviewsCount: 184,
    image: "/assets/tours/tour-xorazm.jpg",
    badge: {
      uz: "Tavsiya etiladi",
      ru: "Рекомендуем",
      en: "Recommended"
    },
    accessibilityFeatures: {
      surdoGuide: true,
      visualAlerts: true,
      wheelchairAccessible: true,
      subtitlesAvailable: true,
      easyTransport: true,
    },
    highlights: {
      uz: [
        "Ayoz qal'a va Tuproq qal'aga qulay transfer",
        "Ichan-Qal'a ichidagi qulay mehmonxonada tunash",
        "Ovozsiz vizual yoritish va audio bo'lmagan ekskursiya",
        "Surdo-tarjimon doimiy guruhingiz bilan birga",
      ],
      ru: [
        "Комфортный трансфер к крепостям Аяз-кала и Топрак-кала",
        "Ночь в доступном отеле внутри Ичан-Калы",
        "Красочная вечерняя подсветка и визуальный комфорт",
        "Постоянное сопровождение сурдопереводчика",
      ],
      en: [
        "Accessible coach transfer to Ayaz-Kala desert fortress",
        "Overnight stay in an accessible boutique hotel inside the walls",
        "Magical illuminated night walking tour with sign guide",
        "Dedicated sign interpreter for the entire group",
      ]
    },
    itinerary: [
      {
        day: 1,
        title: {
          uz: "Urganch - Qadimiy Xorazm qal'alari va Xiva",
          ru: "Ургенч - Крепости Древнего Хорезма и Хива",
          en: "Urgench - Ancient Khorezm Fortresses & Khiva"
        },
        desc: {
          uz: "Kutib olish, sahro qal'alari bo'ylab sayohat va Xivadagi mehmonxonaga joylashish.",
          ru: "Встреча, осмотр древних пустынных крепостей и заселение в отель Хивы.",
          en: "Arrival, tour of the thousand-year-old desert fortresses, check-in in Khiva."
        }
      },
      {
        day: 2,
        title: {
          uz: "Ichan-Qal'a durdonalari va Toshhovli",
          ru: "Шедевры Ичан-Калы и дворец Таш-Хаули",
          en: "Ichan-Kala Highlights & Tash-Khauli"
        },
        desc: {
          uz: "Pahlavon Mahmud maqbarasi, Islomxo'ja minorasi va esdalik sovg'alar xaridi.",
          ru: "Мавзолей Пахлаван-Махмуда, минарет Ислам-Ходжа и покупка сувениров.",
          en: "Pahlavan Mahmud mausoleum, Islam Khodja minaret, and visual souvenir shopping."
        }
      }
    ],
    signLanguageVideoAvailable: true,
  },
  {
    id: 'xorazm-ichan-qala-moynaq-3days',
    title: {
      uz: "Xorazm, Ichan-Qal'a va Mo'ynoq",
      ru: "Хорезм, Ичан-Кала и Муйнак",
      en: "Khorezm, Ichan-Kala and Moynaq"
    },
    category: {
      uz: "Katta O'zbekiston",
      ru: "Гранд Узбекистан",
      en: "Grand Uzbekistan"
    },
    description: {
      uz: "Ichan-Qal'adan Orol dengizi bo'yidagi Mo'ynoq kemalar qabristonigacha bo'lgan unutilmas vizual ekspeditsiya.",
      ru: "Незабываемая экспедиция от сказочной Хивы до легендарного Кладбища кораблей на Аральском море в Муйнаке.",
      en: "An unforgettable sensory expedition from the turquoise citadel of Khiva to the historic Aral Sea ship cemetery in Moynaq."
    },
    duration: {
      uz: "3 kun",
      ru: "3 дня",
      en: "3 days"
    },
    location: {
      uz: "Xorazm",
      ru: "Хорезм",
      en: "Khorezm"
    },
    price: 240,
    priceFormatted: {
      uz: "3 000 000 so'm",
      ru: "3 000 000 сум",
      en: "$240"
    },
    rating: 4.97,
    reviewsCount: 118,
    image: "/assets/tours/tour-moynaq.jpg",
    badge: {
      uz: "Eksklyuziv",
      ru: "Эксклюзив",
      en: "Exclusive"
    },
    accessibilityFeatures: {
      surdoGuide: true,
      visualAlerts: true,
      wheelchairAccessible: true,
      subtitlesAvailable: true,
      easyTransport: true,
    },
    highlights: {
      uz: [
        "Mo'ynoqdagi mashhur Kemalar qabristoni bo'ylab vizual sayr",
        "Orol dengizi tarixi muzeyida surdo-tushuntirish",
        "Qoraqalpog'iston milliy taomlari va madaniyati bilan tanishuv",
        "Maxsus qulay to'siqsiz mikroavtobusda butun yo'l transferi",
      ],
      ru: [
        "Прогулка по знаменитому Кладбищу кораблей в Муйнаке",
        "Экскурсия в музее истории Аральского моря с сурдогидом",
        "Знакомство с каракалпакской культурой и традициями",
        "Комфортабельный адаптированный автобус на всем маршруте",
      ],
      en: [
        "Walking among the iconic stranded ships in Moynaq",
        "Guided sign tour at the Aral Sea Ecological History Museum",
        "Cultural tasting and Karakalpak nomadic crafts",
        "High-comfort adapted coach for smooth scenic travel",
      ]
    },
    itinerary: [
      {
        day: 1,
        title: {
          uz: "Xivaga yetib kelish va Ichan-Qal'a",
          ru: "Прибытие в Хиву и осмотр Ичан-Калы",
          en: "Arrival in Khiva & Ichan-Kala Citadel"
        },
        desc: {
          uz: "Kutib olish, shinam mehmonxonaga joylashish va Ichan-Qal'a me'morchiligi bilan tanishuv.",
          ru: "Встреча, заселение в отель и экскурсия с сурдогидом по Ичан-Кале.",
          en: "Meet and greet, accessible boutique hotel check-in, and guided sign walk."
        }
      },
      {
        day: 2,
        title: {
          uz: "Nukus orqali Mo'ynoqqa yo'l va Kemalar qabristoni",
          ru: "Дорога в Муйнак через Нукус и Кладбище кораблей",
          en: "Drive to Moynaq & Ship Cemetery"
        },
        desc: {
          uz: "Savitskiy muzeyi ziyorati, Mo'ynoqqa yetib borish va qumtepalar orasidagi kemalar fotosessiyasi.",
          ru: "Музей Савицкого в Нукусе, прибытие в Муйнак, памятная фотосессия у кораблей.",
          en: "Savitsky Art Museum, scenic drive to Moynaq, visual sunset at the ship graveyard."
        }
      },
      {
        day: 3,
        title: {
          uz: "Mizdakxon majmuasi va qaytish",
          ru: "Древний комплекс Миздахкан и возвращение",
          en: "Ancient Mizdakhkan Complex & Departure"
        },
        desc: {
          uz: "Qadimiy nekropol sirlari, xaridlar va Nukus yoki Urganch aeroportiga kuzatish.",
          ru: "Таинственный некрополь Миздахкан и трансфер в аэропорт Нукуса/Ургенча.",
          en: "Exploring the legendary ancient necropolis and accessible departure transfer."
        }
      }
    ],
    signLanguageVideoAvailable: true,
  }
];
