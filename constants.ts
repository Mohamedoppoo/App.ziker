
import { Dhikr } from './types';

export const DEFAULT_DHIKR: Dhikr[] = [
  {
    arabic: "سُبْحَانَ ٱللَّٰهِ",
    transliteration: "Subhan Allah",
    translation: "Glory be to Allah",
    benefit: "Removes sins even if they are like the foam of the sea."
  },
  {
    arabic: "ٱلْحَمْدُ لِلَّٰهِ",
    transliteration: "Alhamdulillah",
    translation: "Praise be to Allah",
    benefit: "Fills the scale of good deeds."
  },
  {
    arabic: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ",
    transliteration: "La ilaha illallah",
    translation: "There is no god but Allah",
    benefit: "The best remembrance and key to Paradise."
  },
  {
    arabic: "ٱللَّٰهُ أَكْبَرُ",
    transliteration: "Allahu Akbar",
    translation: "Allah is the Greatest",
    benefit: "Plants a tree for the believer in Paradise."
  },
  {
    arabic: "أَسْتَغْفِرُ ٱللَّٰهَ",
    transliteration: "Astaghfirullah",
    translation: "I seek forgiveness from Allah",
    benefit: "Opens doors of sustenance and relief from anxiety."
  }
];

export const THEME = {
  bg: "from-[#FDFBF7] to-[#F3F9F1]",
  primary: "#4A7C59",
  accent: "#A5D6A7",
  secondary: "#E3F2FD",
  text: "#2D3436",
  muted: "#95A5A6"
};
