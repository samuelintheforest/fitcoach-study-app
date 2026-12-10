import { StudyModuleMeta } from '../core/models/study.models';

export const STUDY_MODULES: StudyModuleMeta[] = [
  {
    id: 'edzeselmelet',
    title: 'Edzéselmélet',
    shortTitle: 'Edzéselmélet',
    sourceLabel: 'Dömötör Edit: Általános edzéselmélet & OKJ Ellenőrző kérdések (2026)',
    description:
      'A sport területei, edzéselvek, szuperkompenzáció, terhelés és adaptáció, motoros képességek, mozgástanítás, hibajavítás, periodizáció és dopping.',
    focus: 'Fogalmi megértés, összefüggések, versenysport vs. fitnesz szemlélet.',
    accentColor: '#075985',
    badgeClasses: 'bg-sky-100 text-sky-900 dark:bg-sky-950/80 dark:text-sky-300',
    icon: 'activity',
  },
  {
    id: 'anatomia',
    title: 'Funkcionális anatómia és Sportélettan',
    shortTitle: 'Anatómia & Élettan',
    sourceLabel: 'Kis Mónika, Kovács Beáta & Fitness Company I–II. (2015/2020)',
    description:
      'Tájékozódás, sejt- és szövettan, csontrendszer, ízületek, vázizmok (eredés–tapadás–működés), ideg-, hormon-, keringési és légzőrendszer, energiaellátás.',
    focus: 'Eredeti latin–magyar szakszókincs, funkcionális működés és szervrendszerek.',
    accentColor: '#0D9488',
    badgeClasses: 'bg-teal-100 text-teal-900 dark:bg-teal-950/80 dark:text-teal-300',
    icon: 'bone',
  },
  {
    id: 'pszichologia',
    title: 'Sportpszichológia és Sportpedagógia',
    shortTitle: 'Pszichológia & Pedagógia',
    sourceLabel: 'Fitness Company Sportpszichológia és Sportpedagógia ellenőrző kérdések (2026)',
    description:
      'Személyiségtípusok, célkitűzés, Maslow-piramis, szorongás, agresszió, stresszreakció, edzői vezetési stílusok, korosztályos nevelés és csapatépítés.',
    focus: 'Esettanulmány-alapú gondolkodás, edzői kommunikáció és pszichés támogatás.',
    accentColor: '#6366F1',
    badgeClasses: 'bg-indigo-100 text-indigo-900 dark:bg-indigo-950/80 dark:text-indigo-300',
    icon: 'brain',
  },
  {
    id: 'gimnasztika',
    title: 'Gimnasztika alapismeretek',
    shortTitle: 'Gimnasztika',
    sourceLabel: 'Fi Emília: Gimnasztika jegyzet (Fitness Company)',
    description:
      'Gimnasztika felosztása, rendgyakorlatok, szabadgyakorlati alapformák, gimnasztikai rajzírás és szaknyelv, képességfejlesztés, testnevelési játékok és szergyakorlatok.',
    focus: 'Szaknyelv, rajzírás, gyakorlati eszközismeret és gyakorlatcsoportok.',
    accentColor: '#D97706',
    badgeClasses: 'bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-300',
    icon: 'dumbbell',
  },
  {
    id: 'aerobik',
    title: 'Aerobik oktatás elmélete és módszertana',
    shortTitle: 'Aerobik módszertan',
    sourceLabel: 'Pati Nagy Attila, Horváth Gréta, Fi Emília, Kapsza K., Gáspár K. (Fitness Company)',
    description:
      'Zene anatómiája és BPM, testtartás, kontraindikált gyakorlatok, óratípusok, órafelépítés, alaplépések, koreográfia-építés, cuing és speciális célcsoportok.',
    focus: 'Óravezetési technika, biztonságos mozgástechnika és módszertani repertoár.',
    accentColor: '#059669',
    badgeClasses: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/80 dark:text-emerald-300',
    icon: 'music',
  },
];

export const MODULE_MAP: Record<StudyModuleMeta['id'], StudyModuleMeta> = STUDY_MODULES.reduce(
  (acc, m) => {
    acc[m.id] = m;
    return acc;
  },
  {} as Record<StudyModuleMeta['id'], StudyModuleMeta>,
);
