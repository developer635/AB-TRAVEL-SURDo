import { Language } from '../types';

export interface SignWord {
  id: string;
  word: Record<Language, string>;
  category: string;
  gestureDescription: Record<Language, string>;
  icon: string; // emoji or gesture illustration indicator
}

export const signDictionaryData: SignWord[] = [
  {
    id: 'hello',
    word: {
      uz: "Salom / Xush kelibsiz",
      ru: "Привет / Добро пожаловать",
      en: "Hello / Welcome"
    },
    category: "Greetings",
    gestureDescription: {
      uz: "O'ng qo'l ochiq kaft bilan peshona yonidan oldinga va pastga muloyim harakatlantiriladi.",
      ru: "Открытая ладонь от виска плавно направляется вперед и вниз в дружеском жесте.",
      en: "Open right hand gently waves forward from the temple in a friendly welcome motion."
    },
    icon: "👋"
  },
  {
    id: 'thank-you',
    word: {
      uz: "Rahmat / Tashakkur",
      ru: "Спасибо / Благодарю",
      en: "Thank you"
    },
    category: "Politeness",
    gestureDescription: {
      uz: "Kaft barmoqlari iyakka tekkizilib, minnatdorlik bilan suhbatdosh tomon uzatiladi.",
      ru: "Пальцы касаются подбородка и плавно вытягиваются ладонью вверх к собеседнику.",
      en: "Fingertips gently touch the chin and extend forward towards the other person."
    },
    icon: "🙏"
  },
  {
    id: 'travel',
    word: {
      uz: "Sayohat / Sayr",
      ru: "Путешествие / Поездка",
      en: "Travel / Journey"
    },
    category: "Tourism",
    gestureDescription: {
      uz: "Bukilgan ikki barmoq (ko'rsatkich va o'rta) oldinga to'lqinsimon yo'l bo'ylab harakatlantiriladi.",
      ru: "Согнутые два пальца (указательный и средний) волнообразно движутся вперед.",
      en: "Bent index and middle fingers sweep forward in a flowing, undulating forward motion."
    },
    icon: "✈️"
  },
  {
    id: 'water',
    word: {
      uz: "Suv / Ichish",
      ru: "Вода / Напиток",
      en: "Water"
    },
    category: "Needs",
    gestureDescription: {
      uz: "Uch barmoq (W shakli) bilan iyakka ikki marta yengil uriladi.",
      ru: "Три пальца (буква W) дважды легко прикасаются к подбородку.",
      en: "Three fingers (W sign) gently tap the chin twice."
    },
    icon: "💧"
  },
  {
    id: 'where',
    word: {
      uz: "Qayerda? / Qayerga?",
      ru: "Где? / Куда?",
      en: "Where is...?"
    },
    category: "Questions",
    gestureDescription: {
      uz: "Ikkala qo'l kaftlari yuqoriga qaragan holda yonga tomon yengil chayqatiladi.",
      ru: "Обе ладони раскрыты вверх и слегка покачиваются из стороны в сторону.",
      en: "Both hands held open, palms up, shaking slightly side-to-side with questioning look."
    },
    icon: "📍"
  },
  {
    id: 'beautiful',
    word: {
      uz: "Juda chiroyli / Ajoyib",
      ru: "Очень красиво / Прекрасно",
      en: "Beautiful / Wonderful"
    },
    category: "Impressions",
    gestureDescription: {
      uz: "Ochiq kaft yuz atrofida aylanma harakat qilib, barmoqlar ohista birlashtiriladi.",
      ru: "Ладонь описывает круг вокруг лица, пальцы плавно собираются в восхищении.",
      en: "Open hand circles gently around the face, fingertips coming together in awe."
    },
    icon: "✨"
  },
  {
    id: 'help',
    word: {
      uz: "Yordam / Ko'mak",
      ru: "Помощь / Помогите",
      en: "Help / Assist"
    },
    category: "Needs",
    gestureDescription: {
      uz: "Bir musht boshqa ochiq kaft ustiga qo'yilib, birgalikda yuqoriga ko'tariladi.",
      ru: "Кулак с поднятым большим пальцем кладется на раскрытую ладонь и поднимается вверх.",
      en: "Closed fist rests on the flat open palm of the other hand and both lift upward."
    },
    icon: "🤝"
  },
  {
    id: 'guide',
    word: {
      uz: "Gid / Surdo-tarjimon",
      ru: "Гид / Сурдопереводчик",
      en: "Tour Guide / Sign Interpreter"
    },
    category: "Tourism",
    gestureDescription: {
      uz: "Bir qo'l boshqa qo'l barmoqlarini muloyim yetaklab, oldinga yo'l ko'rsatish ishorasi qilinadi.",
      ru: "Одна рука мягко направляет пальцы другой вперед, символизируя путь и наставничество.",
      en: "One hand gently leads the fingers of the other hand forward, guiding the path."
    },
    icon: "🧭"
  }
];
