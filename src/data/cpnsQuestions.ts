import { SKDQuestion } from '../types/exam';
import {
  EXAM_PACKAGES,
  OFFICIAL_BKN_BENCHMARK,
  OFFICIAL_POLRI_BENCHMARK,
  OFFICIAL_TNI_BENCHMARK,
} from './examCatalog';
import {
  POLRI_NUMERIK_EXTRA_QUESTIONS,
  POLRI_PSI_EXTRA_QUESTIONS,
  POLRI_WK_EXTRA_QUESTIONS,
} from './polriExtraQuestions';
import { POLRI_INGGRIS_QUESTIONS } from './polriInggrisQuestions';
import { POLRI_PU_QUESTIONS } from './polriPuQuestions';
import { TIU_QUESTIONS } from './tiuQuestions';
import { TKP_QUESTIONS } from './tkpQuestions';
import { TNI_BAHASA_EXTRA_QUESTIONS } from './tniBahasaQuestions';
import { TNI_DOKTRIN_QUESTIONS } from './tniDoktrinQuestions';
import { TWK_QUESTIONS } from './twkQuestions';

export {
  EXAM_PACKAGES,
  OFFICIAL_BKN_BENCHMARK,
  OFFICIAL_POLRI_BENCHMARK,
  OFFICIAL_TNI_BENCHMARK,
};

// Assemble 50 unique WK_POLRI questions (30 TWK + 20 extra WK Polri)
const WK_POLRI_QUESTIONS: SKDQuestion[] = [
  ...TWK_QUESTIONS.map((q, i) => ({
    ...q,
    id: `wk-${String(i + 1).padStart(2, '0')}`,
    category: 'WK_POLRI' as const,
  })),
  ...POLRI_WK_EXTRA_QUESTIONS,
];

// Assemble 50 unique NUM_POLRI questions (25 TIU numerik + 25 extra Matematika Polri)
const NUM_POLRI_QUESTIONS: SKDQuestion[] = [
  ...[...TIU_QUESTIONS.slice(3, 15), ...TIU_QUESTIONS.slice(18, 31)].map((q, i) => ({
    ...q,
    id: `num-${String(i + 1).padStart(2, '0')}`,
    category: 'NUM_POLRI' as const,
  })),
  ...POLRI_NUMERIK_EXTRA_QUESTIONS,
];

// Assemble 50 unique PSI_POLRI questions (20 TIU verbal/analitis/figural + 30 extra Psikologi Polri)
const PSI_POLRI_QUESTIONS: SKDQuestion[] = [
  ...[...TIU_QUESTIONS.slice(0, 3), ...TIU_QUESTIONS.slice(15, 18), ...TIU_QUESTIONS.slice(21, 35)].map(
    (q, i) => ({
      ...q,
      id: `psi-${String(i + 1).padStart(2, '0')}`,
      category: 'PSI_POLRI' as const,
    })
  ),
  ...POLRI_PSI_EXTRA_QUESTIONS,
];

// Assemble 50 unique WK_TNI questions (30 Doktrin & UU TNI + 20 Pilar Negara/UUD 1945/Bela Negara inti)
const WK_TNI_CORE_TWK = TWK_QUESTIONS.filter(
  (q) => !q.subtopic.includes('Bahasa Indonesia') && !q.subtopic.includes('Netralitas ASN')
).slice(0, 20);

const WK_TNI_QUESTIONS: SKDQuestion[] = [
  ...TNI_DOKTRIN_QUESTIONS,
  ...WK_TNI_CORE_TWK.map((q, i) => ({
    ...q,
    id: `tni-wk-${String(31 + i).padStart(2, '0')}`,
    category: 'WK_TNI' as const,
  })),
];

// Assemble 50 unique IND_TNI questions (5 Bahasa Indonesia TWK + 45 Bahasa Indonesia TNI)
const IND_TNI_CORE = TWK_QUESTIONS.filter((q) => q.subtopic.includes('Bahasa Indonesia')).slice(0, 5);

const IND_TNI_QUESTIONS: SKDQuestion[] = [
  ...IND_TNI_CORE.map((q, i) => ({
    ...q,
    id: `tni-ind-${String(i + 1).padStart(2, '0')}`,
    category: 'IND_TNI' as const,
  })),
  ...TNI_BAHASA_EXTRA_QUESTIONS,
];

// Assemble 50 unique MTK_TNI questions
const MTK_TNI_QUESTIONS: SKDQuestion[] = NUM_POLRI_QUESTIONS.map((q, i) => ({
  ...q,
  id: `tni-mtk-${String(i + 1).padStart(2, '0')}`,
  category: 'MTK_TNI' as const,
}));

// Assemble 50 unique ING_TNI questions (replacing police-specific passage with defense-logistics passage)
const ING_TNI_QUESTIONS: SKDQuestion[] = POLRI_INGGRIS_QUESTIONS.map((q, i) => {
  if (q.id === 'ing-26') {
    return {
      id: 'tni-ing-26',
      category: 'ING_TNI' as const,
      subtopic: 'Reading Comprehension · Passage 1',
      prompt:
        'Read the passage: "Modern disaster-response missions require close coordination between armed forces engineers and civilian agencies. Rapid deployment of mobile bridges, field hospitals, and clean-water units depends on joint training conducted long before an emergency strikes." What is the main idea of the passage?',
      options: [
        { key: 'A', text: 'Civilian agencies should never coordinate with military engineering units.' },
        { key: 'B', text: 'Effective disaster response relies on prior joint training and close civil-military coordination.' },
        { key: 'C', text: 'Mobile bridges are unnecessary during natural disasters.' },
        { key: 'D', text: 'Field hospitals can only operate without logistic planning.' },
        { key: 'E', text: 'Joint training should only begin after an emergency ends.' },
      ],
      correctOption: 'B',
      explanation:
        'Kalimat pertama dan kedua menyoroti bahwa respons bencana yang cepat menuntut koordinasi erat dan latihan bersama sebelum keadaan darurat terjadi.',
    };
  }
  if (q.id === 'ing-27') {
    return {
      id: 'tni-ing-27',
      category: 'ING_TNI' as const,
      subtopic: 'Reading Comprehension · Passage 1',
      prompt:
        'Based on the same passage ("Rapid deployment of mobile bridges, field hospitals, and clean-water units depends on joint training..."), what enables rapid deployment of relief equipment?',
      options: [
        { key: 'A', text: 'Prior joint exercises between military engineers and civilian agencies' },
        { key: 'B', text: 'Waiting until all roads are permanently rebuilt' },
        { key: 'C', text: 'Avoiding logistical preparation before emergencies' },
        { key: 'D', text: 'Restricting clean-water units to urban areas only' },
        { key: 'E', text: 'Canceling communication protocols during relief operations' },
      ],
      correctOption: 'A',
      explanation:
        'Teks menyebut secara eksplisit bahwa pengerahan cepat jembatan portabel, rumah sakit lapangan, dan unit air bersih bergantung pada latihan bersama ("depends on joint training").',
    };
  }
  return {
    ...q,
    id: `tni-ing-${String(i + 1).padStart(2, '0')}`,
    category: 'ING_TNI' as const,
  };
});

// Assemble 50 unique PSI_TNI questions (adapting Polri wording cleanly to TNI field psychology)
const PSI_TNI_QUESTIONS: SKDQuestion[] = PSI_POLRI_QUESTIONS.map((q, i) => ({
  ...q,
  id: `tni-psi-${String(i + 1).padStart(2, '0')}`,
  category: 'PSI_TNI' as const,
  explanation: q.explanation
    .replaceAll('kepribadian Polri', 'kepribadian prajurit TNI')
    .replaceAll('lapangan Polri', 'lapangan TNI'),
}));

export const CPNS_QUESTIONS: SKDQuestion[] = [
  ...TWK_QUESTIONS,
  ...TIU_QUESTIONS,
  ...TKP_QUESTIONS,
  ...POLRI_PU_QUESTIONS,
  ...WK_POLRI_QUESTIONS,
  ...NUM_POLRI_QUESTIONS,
  ...POLRI_INGGRIS_QUESTIONS,
  ...PSI_POLRI_QUESTIONS,
  ...WK_TNI_QUESTIONS,
  ...MTK_TNI_QUESTIONS,
  ...IND_TNI_QUESTIONS,
  ...ING_TNI_QUESTIONS,
  ...PSI_TNI_QUESTIONS,
];
