/* ═══════════════════════════════════════════════════
   MantraSetu — Mock Mantra Data
   Replace with API fetch in production.
   ═══════════════════════════════════════════════════ */

export interface Mantra {
  id: string;
  title: string;
  devanagari: string;
  transliteration: string;
  shortMeaning: string;
  description: string;
  shortVersion: string;
  duration: string;
  audioUrl: string;
  category: string;
}

export const MANTRA_CARDS: Mantra[] = [
  {
    id: "mantra_1",
    title: "Om",
    devanagari: "ॐ",
    transliteration: "Om",
    shortMeaning: "The primordial sound of the universe",
    description:
      "Om is considered the universal vibration from which all creation emerges. Chanting Om helps calm the mind and align inner awareness.",
    shortVersion: "ॐ",
    duration: "1 min",
    audioUrl: "/audio/om.mp3",
    category: "universal",
  },
  {
    id: "mantra_2",
    title: "Gayatri Mantra",
    devanagari:
      "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्",
    transliteration:
      "Om Bhur Bhuvah Swaha Tat Savitur Varenyam Bhargo Devasya Dheemahi Dhiyo Yo Nah Prachodayat",
    shortMeaning: "A prayer for wisdom and enlightenment",
    description:
      "The Gayatri Mantra is one of the most revered Vedic mantras. It invokes divine light to illuminate our intellect and guide us on the right path.",
    shortVersion: "ॐ भूर्भुवः स्वः",
    duration: "3 min",
    audioUrl: "/audio/gayatri.mp3",
    category: "wisdom",
  },
  {
    id: "mantra_3",
    title: "Maha Mrityunjaya Mantra",
    devanagari:
      "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात्",
    transliteration:
      "Om Tryambakam Yajamahe Sugandhim Pushtivardhanam Urvarukamiva Bandhanan Mrityor Mukshiya Maamritat",
    shortMeaning: "A mantra for healing and protection",
    description:
      "This powerful mantra is dedicated to Lord Shiva and is believed to promote healing, longevity, and freedom from fear.",
    shortVersion: "ॐ त्र्यम्बकं यजामहे",
    duration: "4 min",
    audioUrl: "/audio/mahamrityunjaya.mp3",
    category: "healing",
  },
  {
    id: "mantra_4",
    title: "Shanti Mantra",
    devanagari: "ॐ शान्तिः शान्तिः शान्तिः",
    transliteration: "Om Shanti Shanti Shanti",
    shortMeaning: "Invocation of peace",
    description:
      "Chanted to bring peace to the mind, body, and surroundings. It represents harmony within and around us.",
    shortVersion: "ॐ शान्तिः",
    duration: "2 min",
    audioUrl: "/audio/shanti.mp3",
    category: "peace",
  },
];
