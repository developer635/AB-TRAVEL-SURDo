import { Destination } from '../types';

export const destinationsData: Destination[] = [
  {
    id: 'khiva',
    name: {
      uz: "Xiva",
      ru: "Хива",
      en: "Khiva"
    },
    region: {
      uz: "Xorazm viloyati",
      ru: "Хорезмская область",
      en: "Khorezm Region"
    },
    description: {
      uz: "Ochiq osmon ostidagi muzey shahar. Kalta Minor va Ichan-Qal'a bo'ylab to'liq to'siqsiz piyodalar zonasi.",
      ru: "Город-музей под открытым небом. Полностью пешеходная и безбарьерная крепость Ичан-Кала.",
      en: "Open-air living museum fortress. Step-free pedestrian jewel of Central Asia."
    },
    image: "/assets/destinations/dest-khiva.jpg",
    accessibleSpotsCount: 16,
    rating: 4.98,
    badge: {
      uz: "YUNESKO",
      ru: "ЮНЕСКО",
      en: "UNESCO"
    },
    highlights: {
      uz: ["Kalta Minor", "Ko'hna Ark", "Juma masjidi", "Toshhovli"],
      ru: ["Кальта-Минар", "Куня-Арк", "Джума-мечеть", "Таш-Хаули"],
      en: ["Kalta Minor", "Kunya-Ark", "Juma Mosque", "Tash-Khauli"]
    }
  },
  {
    id: 'samarkand',
    name: {
      uz: "Samarqand",
      ru: "Самарканд",
      en: "Samarkand"
    },
    region: {
      uz: "Samarqand viloyati",
      ru: "Самаркандская область",
      en: "Samarkand Region"
    },
    description: {
      uz: "Buyuk Ipak Yo'lining yuragi, Registon maydoni va moviy gumbazlar. Surdo-gidlar hamrohligida unutilmas sayohat.",
      ru: "Сердце Великого Шелкового Пути, площадь Регистан и лазурные купола.",
      en: "Heart of the Silk Road with monumental Registan Square and azure domes."
    },
    image: "/assets/destinations/dest-samarkand.jpg",
    accessibleSpotsCount: 22,
    rating: 4.95,
    badge: {
      uz: "Registon",
      ru: "Регистан",
      en: "Registan"
    },
    highlights: {
      uz: ["Registon maydoni", "Go'ri Amir", "Bibixonim", "Shohi Zinda"],
      ru: ["Площадь Регистан", "Гур-Эмир", "Биби-Ханым", "Шахи-Зинда"],
      en: ["Registan Square", "Gur-e-Amir", "Bibi-Khanym", "Shah-i-Zinda"]
    }
  },
  {
    id: 'bukhara',
    name: {
      uz: "Buxoro",
      ru: "Бухара",
      en: "Bukhara"
    },
    region: {
      uz: "Buxoro viloyati",
      ru: "Бухарская область",
      en: "Bukhara Region"
    },
    description: {
      uz: "Qadimiy minoralar, Labi Hovuz va 2500 yillik me'moriy obidalar. To'liq vizual xizmat va tinchlik maskani.",
      ru: "Древние минареты, Ляби-Хауз и неповторимая атмосфера 2500-летней истории.",
      en: "Ancient minarets, peaceful Lyabi-Khauz, and 2,500 years of living history."
    },
    image: "/assets/destinations/dest-bukhara.jpg",
    accessibleSpotsCount: 18,
    rating: 4.94,
    badge: {
      uz: "Madaniyat",
      ru: "Культура",
      en: "Culture"
    },
    highlights: {
      uz: ["Minorai Kalon", "Ark qal'asi", "Labi Hovuz", "Mir Arab"],
      ru: ["Минарет Калян", "Крепость Арк", "Ляби-Хауз", "Мири Араб"],
      en: ["Kalyan Minaret", "Ark Citadel", "Lyabi-Khauz", "Mir-i-Arab"]
    }
  },
  {
    id: 'moynaq',
    name: {
      uz: "Mo'ynoq",
      ru: "Муйнак",
      en: "Moynaq"
    },
    region: {
      uz: "Qoraqalpog'iston",
      ru: "Каракалпакстан",
      en: "Karakalpakstan"
    },
    description: {
      uz: "Orol dengizining mashhur Kemalar qabristoni, ekologik muzey va o'ziga xos sahro landshafti.",
      ru: "Легендарное Кладбище кораблей на дне Аральского моря и музей экологии.",
      en: "Iconic ship cemetery on the former Aral seabed and unique desert panorama."
    },
    image: "/assets/destinations/dest-moynaq.jpg",
    accessibleSpotsCount: 8,
    rating: 4.91,
    badge: {
      uz: "Orol dengizi",
      ru: "Арал",
      en: "Aral Sea"
    },
    highlights: {
      uz: ["Kemalar qabristoni", "Orol tarixi muzeyi", "Ustyurt platosi", "Milliy o'tovlar"],
      ru: ["Кладбище кораблей", "Музей Арала", "Плато Устюрт", "Юртовые лагеря"],
      en: ["Ship Graveyard", "Aral Museum", "Ustyurt Plateau", "Yurt Camps"]
    }
  }
];
