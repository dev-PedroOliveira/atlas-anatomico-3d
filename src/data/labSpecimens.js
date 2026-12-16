import { getLocalizedText } from '../i18n/localeHelpers.js';

export const LAB_REGIONS = [
  { id: 'all', label: 'Todos', labels: { pt: 'Todos', en: 'All', la: 'Omnia' } },
  {
    id: 'head_neck',
    label: 'Cabeça & Pescoço',
    labels: { pt: 'Cabeça & Pescoço', en: 'Head & Neck', la: 'Caput et Collum' },
  },
  { id: 'neuro', label: 'Neuro', labels: { pt: 'Neuro', en: 'Neuro', la: 'Neuro' } },
  {
    id: 'thorax_heart',
    label: 'Tórax & Coração',
    labels: { pt: 'Tórax & Coração', en: 'Thorax & Heart', la: 'Thorax et Cor' },
  },
  {
    id: 'abdomen_pelvis',
    label: 'Abdome & Pelve',
    labels: { pt: 'Abdome & Pelve', en: 'Abdomen & Pelvis', la: 'Abdomen et Pelvis' },
  },
  { id: 'limbs', label: 'Membros', labels: { pt: 'Membros', en: 'Limbs', la: 'Membra' } },
];

/**
 * Metadados das peças do Laboratório e índice leve de estruturas sincronizado
 * com os roteiros canônicos em `public/data/lab/<specimenId>.json`.
 * O conteúdo descritivo rico reside exclusivamente nos JSONs de `public/data/lab/`.
 */
export const LAB_SPECIMENS = [
  {
    id: 'head_sagittal',
    title: {
      pt: 'Cabeça & Nariz (Corte Sagital)',
      en: 'Head & Nasal Cavity (Sagittal)',
      la: 'Caput et Cavitas Nasi (Sectio Sagittalis)',
    },
    subtitle: {
      pt: 'Cavidade nasal, seios paranasais, cavidade oral, faringe e laringe em corte sagital.',
      en: 'Nasal cavity, paranasal sinuses, oral cavity, pharynx, and larynx in sagittal section.',
      la: 'Cavitas nasi, sinus paranasales, cavitas oris, pharynx et larynx in sectione sagittali.',
    },
    region: 'head_neck',
    type: {
      pt: 'Corte Sagital',
      en: 'Sagittal Section',
      la: 'Sectio Sagittalis',
    },
    modelPath: '/models/sections/head-sagittal.glb',
    thumbnail: '/thumbnails/head-sagittal.webp',
    tags: [
      'cabeça',
      'pescoço',
      'nariz',
      'cavidade nasal',
      'seios paranasais',
      'cavidade oral',
      'faringe',
      'laringe',
      'pregas vocais',
      'epiglote',
      'osso hioide',
      'corte sagital',
      'otorrino',
      'vias aéreas',
      'head',
      'neck',
      'nose',
      'nasal cavity',
      'paranasal sinuses',
      'oral cavity',
      'pharynx',
      'larynx',
      'vocal folds',
      'epiglottis',
      'hyoid',
      'sagittal section',
      'ent',
      'airways',
    ],
    targetHeight: 1.05,
    rotationY: -Math.PI / 2,
    defaultCamera: {
      position: [0, 0.92, 1.55],
      target: [0, 0.9, 0],
    },
    credits: {
      title: 'Man Hummus',
      author: 'AnatomyNUIG',
      source: 'Sketchfab',
      license: 'CC BY 4.0',
      url: 'https://sketchfab.com/3d-models/man-hummus-f799d3a3ef4045778f6af8a711646ad2',
    },
    pins: [
      {
        id: 'vestibulo-nasal',
        groupId: 'cavidade-nasal',
        system: 'organs',
        number: null,
        names: { pt: 'Vestíbulo nasal', en: 'Nasal vestibule', la: 'Vestibulum nasi' },
      },
      {
        id: 'concha-nasal-superior',
        groupId: 'cavidade-nasal',
        system: 'skeletal',
        number: 1,
        pin2d: [-0.14, 1.09],
        names: {
          pt: 'Concha nasal superior',
          en: 'Superior nasal concha',
          la: 'Concha nasalis superior',
        },
      },
      {
        id: 'concha-nasal-media',
        groupId: 'cavidade-nasal',
        system: 'skeletal',
        number: 2,
        pin2d: [-0.14, 1.05],
        names: {
          pt: 'Concha nasal média',
          en: 'Middle nasal concha',
          la: 'Concha nasalis media',
        },
      },
      {
        id: 'concha-nasal-inferior',
        groupId: 'cavidade-nasal',
        system: 'skeletal',
        number: 3,
        pin2d: [-0.15, 1.01],
        names: {
          pt: 'Concha nasal inferior',
          en: 'Inferior nasal concha',
          la: 'Concha nasalis inferior',
        },
      },
      {
        id: 'recesso-esfenoetmoidal',
        groupId: 'cavidade-nasal',
        system: 'organs',
        number: null,
        names: {
          pt: 'Recesso esfenoetmoidal',
          en: 'Sphenoethmoidal recess',
          la: 'Recessus sphenoethmoidalis',
        },
      },
      {
        id: 'meato-nasal-superior',
        groupId: 'cavidade-nasal',
        system: 'organs',
        number: null,
        names: {
          pt: 'Meato nasal superior',
          en: 'Superior nasal meatus',
          la: 'Meatus nasi superior',
        },
      },
      {
        id: 'meato-nasal-medio',
        groupId: 'cavidade-nasal',
        system: 'organs',
        number: null,
        names: {
          pt: 'Meato nasal médio e Hiato semilunar',
          en: 'Middle nasal meatus & Semilunar hiatus',
          la: 'Meatus nasi medius / Hiatus semilunaris',
        },
      },
      {
        id: 'meato-nasal-inferior',
        groupId: 'cavidade-nasal',
        system: 'organs',
        number: null,
        names: {
          pt: 'Meato nasal inferior',
          en: 'Inferior nasal meatus',
          la: 'Meatus nasi inferior',
        },
      },
      {
        id: 'septo-nasal',
        groupId: 'cavidade-nasal',
        system: 'skeletal',
        number: null,
        names: {
          pt: 'Septo nasal (ósseo e cartilagíneo)',
          en: 'Nasal septum',
          la: 'Septum nasi',
        },
      },
      {
        id: 'seio-frontal',
        groupId: 'seios-paranasais',
        system: 'organs',
        number: 4,
        pin2d: [-0.21, 1.19],
        names: { pt: 'Seio frontal', en: 'Frontal sinus', la: 'Sinus frontalis' },
      },
      {
        id: 'seio-esfenoidal',
        groupId: 'seios-paranasais',
        system: 'organs',
        number: 5,
        pin2d: [-0.06, 1.09],
        names: { pt: 'Seio esfenoidal', en: 'Sphenoid sinus', la: 'Sinus sphenoidalis' },
      },
      {
        id: 'celulas-etmoidais',
        groupId: 'seios-paranasais',
        system: 'organs',
        number: null,
        names: {
          pt: 'Células etmoidais',
          en: 'Ethmoidal cells',
          la: 'Cellulae ethmoidales',
        },
      },
      {
        id: 'seio-maxilar',
        groupId: 'seios-paranasais',
        system: 'organs',
        number: null,
        names: { pt: 'Seio maxilar', en: 'Maxillary sinus', la: 'Sinus maxillaris' },
      },
      {
        id: 'palato-duro',
        groupId: 'cavidade-oral-lingua',
        system: 'organs',
        number: 6,
        pin2d: [-0.15, 0.93],
        names: { pt: 'Palato duro', en: 'Hard palate', la: 'Palatum durum' },
      },
      {
        id: 'palato-mole-uvula',
        groupId: 'cavidade-oral-lingua',
        system: 'organs',
        number: null,
        names: {
          pt: 'Palato mole e Úvula palatina',
          en: 'Soft palate & Uvula',
          la: 'Palatum molle et Uvula palatina',
        },
      },
      {
        id: 'lingua-corpo-base',
        groupId: 'cavidade-oral-lingua',
        system: 'organs',
        number: 7,
        pin2d: [-0.14, 0.85],
        names: {
          pt: 'Língua (Ápice, Corpo, Base e Sulco terminal)',
          en: 'Tongue (Apex, Body, Root & Terminal sulcus)',
          la: 'Lingua (Apex, Corpus, Radix et Sulcus terminalis)',
        },
      },
      {
        id: 'musculo-genioglosso',
        groupId: 'cavidade-oral-lingua',
        system: 'muscular',
        number: null,
        names: {
          pt: 'Músculo genioglosso',
          en: 'Genioglossus muscle',
          la: 'Musculus genioglossus',
        },
      },
      {
        id: 'tonsila-palatina-fossa',
        groupId: 'cavidade-oral-lingua',
        system: 'organs',
        number: null,
        names: {
          pt: 'Tonsila palatina e Fossa tonsilar',
          en: 'Palatine tonsil & Tonsillar fossa',
          la: 'Tonsilla palatina et Fossa tonsillaris',
        },
      },
      {
        id: 'nasofaringe-tonsila-faringea',
        groupId: 'faringe',
        system: 'organs',
        number: 8,
        pin2d: [-0.04, 0.99],
        names: {
          pt: 'Nasofaringe e Tonsila faríngea',
          en: 'Nasopharynx & Pharyngeal tonsil',
          la: 'Pars nasalis pharyngis / Tonsilla pharyngealis',
        },
      },
      {
        id: 'ostio-tuba-auditiva-toro',
        groupId: 'faringe',
        system: 'organs',
        number: 9,
        pin2d: [-0.05, 1.02],
        names: {
          pt: 'Óstio faríngeo da tuba auditiva e Toro tubário',
          en: 'Pharyngeal opening of auditory tube & Torus tubarius',
          la: 'Ostium pharyngeum tubae auditivae / Torus tubarius',
        },
      },
      {
        id: 'orofaringe',
        groupId: 'faringe',
        system: 'organs',
        number: null,
        names: { pt: 'Orofaringe', en: 'Oropharynx', la: 'Pars oralis pharyngis' },
      },
      {
        id: 'laringofaringe-recesso-piriforme',
        groupId: 'faringe',
        system: 'organs',
        number: null,
        names: {
          pt: 'Laringofaringe e Recesso piriforme',
          en: 'Laryngopharynx & Piriform recess',
          la: 'Pars laryngea pharyngis / Recessus piriformis',
        },
      },
      {
        id: 'osso-hioide',
        groupId: 'laringe-traqueia',
        system: 'skeletal',
        number: null,
        names: { pt: 'Osso hioide', en: 'Hyoid bone', la: 'Os hyoideum' },
      },
      {
        id: 'cartilagem-epiglote-valecula',
        groupId: 'laringe-traqueia',
        system: 'skeletal',
        number: null,
        names: {
          pt: 'Cartilagem epiglótica e Valécula epiglótica',
          en: 'Epiglottis & Epiglottic vallecula',
          la: 'Cartilago epiglottica / Vallecula epiglottica',
        },
      },
      {
        id: 'cartilagem-tireoidea',
        groupId: 'laringe-traqueia',
        system: 'skeletal',
        number: null,
        names: {
          pt: 'Cartilagem tireóidea',
          en: 'Thyroid cartilage',
          la: 'Cartilago thyroidea',
        },
      },
      {
        id: 'cartilagem-cricoidea',
        groupId: 'laringe-traqueia',
        system: 'skeletal',
        number: null,
        names: {
          pt: 'Cartilagem cricóidea',
          en: 'Cricoid cartilage',
          la: 'Cartilago cricoidea',
        },
      },
      {
        id: 'pregas-vestibulares-ventriculo',
        groupId: 'laringe-traqueia',
        system: 'organs',
        number: null,
        names: {
          pt: 'Vestíbulo, Pregas vestibulares e Ventrículo da laringe',
          en: 'Laryngeal vestibule, Vestibular folds & Ventricle',
          la: 'Vestibulum laryngis, Plicae vestibulares et Ventriculus laryngis',
        },
      },
      {
        id: 'pregas-vocais',
        groupId: 'laringe-traqueia',
        system: 'organs',
        number: null,
        names: {
          pt: 'Pregas vocais e Glote',
          en: 'Vocal folds & Glottis',
          la: 'Plicae vocales et Glottis',
        },
      },
    ],
  },
  {
    id: 'brain_midsagittal',
    title: {
      pt: 'Encéfalo Vascular (Corte Mediano)',
      en: 'Vascular Brain (Midsagittal)',
      la: 'Encephalon Vasculare (Sectio Mediana)',
    },
    subtitle: {
      pt: 'Irrigação arterial medial, corpo caloso, ventrículos, tronco encefálico e cerebelo.',
      en: 'Medial arterial supply, corpus callosum, ventricles, brainstem, and cerebellum.',
      la: 'Irrigatio arterialis medialis, corpus callosum, ventriculi, truncus encephali et cerebellum.',
    },
    region: 'neuro',
    type: {
      pt: 'Corte Mediano Vascular',
      en: 'Vascular Midsagittal',
      la: 'Sectio Mediana Vascularis',
    },
    modelPath: '/models/sections/brain-midsagittal.glb',
    thumbnail: '/thumbnails/brain-midsagittal.webp',
    tags: [
      'neuro',
      'neuroanatomia',
      'encéfalo',
      'cérebro',
      'vascular',
      'artérias',
      'corte mediano',
      'tronco encefálico',
      'cerebelo',
      'neuroanatomy',
      'brain',
      'encephalon',
      'arteries',
      'midsagittal',
      'brainstem',
      'cerebellum',
    ],
    targetHeight: 0.95,
    rotationY: 0,
    defaultCamera: {
      position: [0, 0.92, 1.45],
      target: [0, 0.9, 0],
    },
    credits: {
      title: 'Vascular Brain Model - Midsagittal Section',
      author: 'larevalo',
      source: 'Sketchfab',
      license: 'CC BY 4.0',
      url: 'https://sketchfab.com/3d-models/vascular-brain-model---midsagittal-section-e9b73c9fa3d3485aa7ac0b0797ea1e0b',
    },
    pins: [
      {
        id: 'sec:brain:aca',
        groupId: 'medial_cortex_vessels',
        system: 'vascular',
        number: 1,
        pin2d: [-0.14, 1.07],
        names: {
          pt: 'Artéria Cerebral Anterior / Pericalosa',
          en: 'Anterior Cerebral / Pericallosal Artery',
          la: 'Arteria cerebri anterior',
        },
      },
      {
        id: 'sec:brain:calcarine',
        groupId: 'medial_cortex_vessels',
        system: 'nervous',
        number: 2,
        pin2d: [0.24, 0.92],
        names: {
          pt: 'Sulco Calcarino (Lobo Occipital)',
          en: 'Calcarine Sulcus (Occipital Lobe)',
          la: 'Sulcus calcarinus',
        },
      },
      {
        id: 'sec:brain:corpus_callosum',
        groupId: 'commissures_limbic',
        system: 'nervous',
        number: 3,
        pin2d: [-0.04, 1.05],
        names: { pt: 'Corpo Caloso', en: 'Corpus Callosum', la: 'Corpus callosum' },
      },
      {
        id: 'sec:brain:fornix',
        groupId: 'commissures_limbic',
        system: 'nervous',
        number: 4,
        pin2d: [-0.02, 0.99],
        names: { pt: 'Fórnix', en: 'Fornix', la: 'Fornix' },
      },
      {
        id: 'sec:brain:thalamus',
        groupId: 'diencephalon_ventricles',
        system: 'nervous',
        number: 5,
        pin2d: [-0.01, 0.93],
        names: {
          pt: 'Tálamo e Aderência Intertalâmica',
          en: 'Thalamus & Interthalamic Adhesion',
          la: 'Thalamus',
        },
      },
      {
        id: 'sec:brain:fourth_ventricle',
        groupId: 'diencephalon_ventricles',
        system: 'nervous',
        number: 6,
        pin2d: [0.05, 0.78],
        names: { pt: 'Quarto Ventrículo', en: 'Fourth Ventricle', la: 'Ventriculus quartus' },
      },
      {
        id: 'sec:brain:midbrain',
        groupId: 'brainstem_cerebellum',
        system: 'nervous',
        number: 7,
        pin2d: [0.01, 0.85],
        names: {
          pt: 'Mesencéfalo e Aqueduto Cerebral',
          en: 'Midbrain & Cerebral Aqueduct',
          la: 'Mesencephalon',
        },
      },
      {
        id: 'sec:brain:pons',
        groupId: 'brainstem_cerebellum',
        system: 'nervous',
        number: 8,
        pin2d: [-0.03, 0.77],
        names: { pt: 'Ponte', en: 'Pons', la: 'Pons' },
      },
      {
        id: 'sec:brain:medulla',
        groupId: 'brainstem_cerebellum',
        system: 'nervous',
        number: 9,
        pin2d: [0.03, 0.65],
        names: {
          pt: 'Bulbo (Medula Oblonga)',
          en: 'Medulla Oblongata',
          la: 'Medulla oblongata',
        },
      },
      {
        id: 'sec:brain:cerebellum',
        groupId: 'brainstem_cerebellum',
        system: 'nervous',
        number: 10,
        pin2d: [0.14, 0.75],
        names: {
          pt: 'Cerebelo (Árvore da Vida)',
          en: 'Cerebellum (Arbor Vitae)',
          la: 'Cerebellum',
        },
      },
    ],
  },
];

const REGION_MAP = Object.fromEntries(LAB_REGIONS.map((r) => [r.id, r]));

const LAB_REGION_TO_CATALOG_SYSTEM = {
  neuro: 'nervous',
  thorax_heart: 'organs',
  abdomen_pelvis: 'organs',
  head_neck: 'organs',
  limbs: 'muscular',
};

const LAB_REGION_TO_CATALOG_REGION = {
  head_neck: 'head',
  neuro: 'head',
  thorax_heart: 'trunk',
  abdomen_pelvis: 'trunk',
  limbs: 'upper_limb',
};

export function normalizeLabSearchText(text) {
  return (text ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function getLabRegionLabel(regionId, language = 'pt') {
  const region = REGION_MAP[regionId];
  if (!region) return regionId ?? '';
  return region.labels?.[language] ?? region.labels?.pt ?? region.label ?? '';
}

export function getSpecimenTitle(specimen, language = 'pt') {
  if (!specimen) return '';
  if (typeof specimen.title === 'string') return specimen.title;
  return specimen.title?.[language] ?? specimen.title?.pt ?? '';
}

export function getSpecimenSubtitle(specimen, language = 'pt') {
  if (!specimen?.subtitle) return '';
  if (typeof specimen.subtitle === 'string') return specimen.subtitle;
  return specimen.subtitle?.[language] ?? specimen.subtitle?.pt ?? '';
}

export function getSpecimenType(specimen, language = 'pt') {
  if (!specimen?.type) return '';
  if (typeof specimen.type === 'string') return specimen.type;
  return specimen.type?.[language] ?? specimen.type?.pt ?? '';
}

export function getLabSpecimenById(id) {
  return LAB_SPECIMENS.find((specimen) => specimen.id === id) ?? null;
}

function toBilingualObject(value) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return {
      pt: value.pt ?? value.en ?? '',
      en: value.en ?? value.pt ?? '',
    };
  }
  const str = typeof value === 'string' ? value : '';
  return { pt: str, en: str };
}

export function labPinToCatalogEntry(specimen, pin) {
  if (!specimen || !pin) return null;
  const names = pin.names ?? {
    pt: pin.pt ?? pin.en ?? pin.la ?? pin.id,
    en: pin.en ?? pin.pt ?? pin.la ?? pin.id,
    la: pin.la ?? pin.en ?? pin.pt ?? pin.id,
  };
  return {
    id: pin.id,
    system: pin.system ?? LAB_REGION_TO_CATALOG_SYSTEM[specimen.region] ?? 'organs',
    region: LAB_REGION_TO_CATALOG_REGION[specimen.region] ?? 'head',
    names,
    summary: toBilingualObject(pin.summary),
    functionText: toBilingualObject(pin.function ?? pin.actions),
    group: pin.group ?? null,
    proximalInsertion: pin.proximalInsertion ?? null,
    distalInsertion: pin.distalInsertion ?? null,
    innervation: pin.innervation ?? null,
    bloodSupply: pin.bloodSupply ?? pin.vascularization ?? null,
    actions: pin.actions ?? null,
    relations: pin.relations ?? null,
    clinical: pin.clinical ?? null,
    clinicalBullets: pin.clinicalBullets ?? null,
    guidingQuestion: pin.guidingQuestion ?? null,
    substructures: pin.substructures ?? null,
    connections: [],
    isSectionStructure: true,
    sectionPieceId: specimen.id,
  };
}

export function labSpecimenToCatalogEntry(specimen, guideItems = null) {
  if (!specimen) return null;
  const titleObj =
    typeof specimen.title === 'string'
      ? { pt: specimen.title, en: specimen.title, la: specimen.title }
      : specimen.title;
  const items =
    Array.isArray(guideItems) && guideItems.length > 0 ? guideItems : (specimen.pins ?? []);
  const pinNamesPt = items.map((p) => p.names?.pt).filter(Boolean).join(', ');
  const pinNamesEn = items.map((p) => p.names?.en).filter(Boolean).join(', ');
  const subtitlePt = getSpecimenSubtitle(specimen, 'pt');
  const subtitleEn = getSpecimenSubtitle(specimen, 'en');
  const summaryPt = subtitlePt
    ? `${subtitlePt}${pinNamesPt ? ` Estruturas mapeadas: ${pinNamesPt}.` : ''}`
    : pinNamesPt;
  const summaryEn = subtitleEn
    ? `${subtitleEn}${pinNamesEn ? ` Mapped structures: ${pinNamesEn}.` : ''}`
    : pinNamesEn;
  const typePt = getSpecimenType(specimen, 'pt');
  const typeEn = getSpecimenType(specimen, 'en');
  return {
    id: `lab-specimen:${specimen.id}`,
    system: LAB_REGION_TO_CATALOG_SYSTEM[specimen.region] ?? 'organs',
    region: LAB_REGION_TO_CATALOG_REGION[specimen.region] ?? 'head',
    names: titleObj,
    summary: { pt: summaryPt, en: summaryEn || summaryPt },
    functionText: {
      pt: `Peça anatômica de laboratório (${typePt}) da região ${getLabRegionLabel(specimen.region, 'pt')}.`,
      en: `Laboratory anatomical specimen (${typeEn}) — ${getLabRegionLabel(specimen.region, 'en')}.`,
    },
    connections: [],
    isSectionStructure: true,
    sectionPieceId: specimen.id,
  };
}

export function searchLabSpecimens(specimens = LAB_SPECIMENS, { query = '', region = 'all' } = {}) {
  const normalizedQuery = normalizeLabSearchText(query.trim());

  return specimens
    .filter((specimen) => region === 'all' || specimen.region === region)
    .map((specimen) => {
      if (!normalizedQuery) {
        return { specimen, matchedPins: [] };
      }

      const titleFields =
        typeof specimen.title === 'string'
          ? [specimen.title]
          : [specimen.title?.pt, specimen.title?.en, specimen.title?.la];

      const subtitleFields =
        typeof specimen.subtitle === 'string'
          ? [specimen.subtitle]
          : [specimen.subtitle?.pt, specimen.subtitle?.en, specimen.subtitle?.la];

      const typeFields =
        typeof specimen.type === 'string'
          ? [specimen.type]
          : [specimen.type?.pt, specimen.type?.en, specimen.type?.la];

      const specimenHaystack = normalizeLabSearchText(
        [
          ...titleFields,
          ...subtitleFields,
          ...typeFields,
          specimen.region,
          getLabRegionLabel(specimen.region, 'pt'),
          getLabRegionLabel(specimen.region, 'en'),
          getLabRegionLabel(specimen.region, 'la'),
          ...(specimen.tags ?? []),
        ].join(' '),
      );

      const matchedPins = (specimen.pins ?? []).filter((pin) => {
        const pinHaystack = normalizeLabSearchText(
          [
            pin.names?.pt,
            pin.names?.en,
            pin.names?.la,
            getLocalizedText(pin.summary, 'pt'),
            getLocalizedText(pin.summary, 'en'),
            getLocalizedText(pin.function, 'pt'),
            getLocalizedText(pin.function, 'en'),
          ].join(' '),
        );
        return pinHaystack.includes(normalizedQuery);
      });

      const matchesSpecimen = specimenHaystack.includes(normalizedQuery);

      if (!matchesSpecimen && matchedPins.length === 0) {
        return null;
      }

      return { specimen, matchedPins };
    })
    .filter(Boolean);
}
