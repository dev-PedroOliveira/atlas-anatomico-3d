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
        number: 10,
        pin2d: [-0.25, 1.0],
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
        number: 11,
        pin2d: [-0.1, 1.1],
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
        number: 12,
        pin2d: [-0.11, 1.07],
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
        number: 13,
        pin2d: [-0.115, 1.02],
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
        number: 14,
        pin2d: [-0.16, 0.97],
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
        number: 15,
        pin2d: [-0.045, 0.93],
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
        number: 16,
        pin2d: [-0.18, 0.82],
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
        number: 17,
        pin2d: [-0.06, 0.85],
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
        number: 18,
        pin2d: [-0.04, 0.82],
        names: { pt: 'Orofaringe', en: 'Oropharynx', la: 'Pars oralis pharyngis' },
      },
      {
        id: 'laringofaringe-recesso-piriforme',
        groupId: 'faringe',
        system: 'organs',
        number: 19,
        pin2d: [-0.03, 0.69],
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
        number: 20,
        pin2d: [-0.16, 0.75],
        names: { pt: 'Osso hioide', en: 'Hyoid bone', la: 'Os hyoideum' },
      },
      {
        id: 'cartilagem-epiglote-valecula',
        groupId: 'laringe-traqueia',
        system: 'skeletal',
        number: 21,
        pin2d: [-0.08, 0.75],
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
        number: 22,
        pin2d: [-0.165, 0.67],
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
        number: 23,
        pin2d: [-0.04, 0.64],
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
        number: 24,
        pin2d: [-0.085, 0.702],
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
        number: 25,
        pin2d: [-0.125, 0.685],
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
        pin2d: [-0.14, 1.11],
        names: {
          pt: 'Artéria Pericalosa (ramo da ACA)',
          en: 'Pericallosal Artery (branch of ACA)',
          la: 'Arteria pericallosa',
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
        id: 'sec:brain:callosomarginal',
        groupId: 'medial_cortex_vessels',
        system: 'vascular',
        number: 11,
        pin2d: [-0.14, 1.18],
        names: {
          pt: 'Artéria Calosomarginal',
          en: 'Callosomarginal Artery',
          la: 'Arteria callosomarginalis',
        },
      },
      {
        id: 'sec:brain:pca_calcarine',
        groupId: 'medial_cortex_vessels',
        system: 'vascular',
        number: 12,
        pin2d: [0.29, 0.89],
        names: {
          pt: 'Ramo Calcarino (Artéria Cerebral Posterior)',
          en: 'Calcarine Branch (Posterior Cerebral Artery)',
          la: 'Ramus calcarinus (Arteria cerebri posterior)',
        },
      },
      {
        id: 'sec:brain:cingulate_gyrus',
        groupId: 'medial_cortex_vessels',
        system: 'nervous',
        number: 13,
        pin2d: [0.04, 1.12],
        names: {
          pt: 'Giro do Cíngulo',
          en: 'Cingulate Gyrus',
          la: 'Gyrus cinguli',
        },
      },
      {
        id: 'sec:brain:parieto_occipital_sulcus',
        groupId: 'medial_cortex_vessels',
        system: 'nervous',
        number: 14,
        pin2d: [0.19, 1.05],
        names: {
          pt: 'Sulco Parieto-occipital',
          en: 'Parieto-occipital Sulcus',
          la: 'Sulcus parietooccipitalis',
        },
      },
      {
        id: 'sec:brain:corpus_callosum',
        groupId: 'commissures_limbic',
        system: 'nervous',
        number: 3,
        pin2d: [-0.04, 1.07],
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
        id: 'sec:brain:septum_pellucidum',
        groupId: 'commissures_limbic',
        system: 'nervous',
        number: 15,
        pin2d: [-0.11, 1.02],
        names: {
          pt: 'Septo Pelúcido',
          en: 'Septum Pellucidum',
          la: 'Septum pellucidum',
        },
      },
      {
        id: 'sec:brain:anterior_commissure',
        groupId: 'commissures_limbic',
        system: 'nervous',
        number: 16,
        pin2d: [-0.1, 0.95],
        names: {
          pt: 'Comissura Anterior',
          en: 'Anterior Commissure',
          la: 'Commissura anterior',
        },
      },
      {
        id: 'sec:brain:thalamus',
        groupId: 'diencephalon_ventricles',
        system: 'nervous',
        number: 5,
        pin2d: [-0.03, 0.95],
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
        id: 'sec:brain:hypothalamus',
        groupId: 'diencephalon_ventricles',
        system: 'nervous',
        number: 17,
        pin2d: [-0.09, 0.91],
        names: {
          pt: 'Hipotálamo',
          en: 'Hypothalamus',
          la: 'Hypothalamus',
        },
      },
      {
        id: 'sec:brain:optic_chiasm',
        groupId: 'diencephalon_ventricles',
        system: 'nervous',
        number: 18,
        pin2d: [-0.14, 0.88],
        names: {
          pt: 'Quiasma Óptico',
          en: 'Optic Chiasm',
          la: 'Chiasma opticum',
        },
      },
      {
        id: 'sec:brain:pituitary',
        groupId: 'diencephalon_ventricles',
        system: 'organs',
        number: 19,
        pin2d: [-0.12, 0.8],
        names: {
          pt: 'Hipófise (Glândula Pituitária)',
          en: 'Pituitary Gland (Hypophysis)',
          la: 'Hypophysis',
        },
      },
      {
        id: 'sec:brain:pineal',
        groupId: 'diencephalon_ventricles',
        system: 'organs',
        number: 20,
        pin2d: [0.035, 0.925],
        names: {
          pt: 'Glândula Pineal',
          en: 'Pineal Gland',
          la: 'Glandula pinealis',
        },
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
  {
    id: 'heart_4chamber',
    title: {
      pt: 'Coração (Corte 4 Câmaras)',
      en: 'Heart (4-Chamber Section)',
      la: 'Cor (Sectio Quattuor Camerarum)',
    },
    subtitle: {
      pt: 'Átrios, ventrículos, septos cardíacos e valvas atrioventriculares em plano subcostal de 4 câmaras.',
      en: 'Atria, ventricles, cardiac septa, and atrioventricular valves in a subcostal 4-chamber plane.',
      la: 'Atria, ventriculi, septa cordis et valvae atrioventriculares in plano quattuor camerarum.',
    },
    region: 'thorax_heart',
    type: {
      pt: 'Corte 4 Câmaras',
      en: '4-Chamber Section',
      la: 'Sectio Quattuor Camerarum',
    },
    modelPath: '/models/sections/heart-4chamber.glb',
    thumbnail: '/thumbnails/heart-4chamber.webp',
    tags: [
      'coração',
      'tórax',
      'câmaras',
      'átrio',
      'ventrículo',
      'septo',
      'valva mitral',
      'valva tricúspide',
      'ecocardiografia',
      'heart',
      'thorax',
      'chambers',
      'atrium',
      'ventricle',
      'septum',
      'mitral valve',
      'tricuspid valve',
      'echocardiography',
    ],
    targetHeight: 1.0,
    rotationY: 0,
    defaultCamera: {
      position: [0, 0.92, 1.5],
      target: [0, 0.9, 0],
    },
    credits: {
      title: 'Cardiac Anatomy: Subcostal 4 Chamber Echo Plane',
      author: 'E-learning UMCG',
      source: 'Sketchfab',
      license: 'CC BY-NC-SA 4.0',
      url: 'https://sketchfab.com/3d-models/cardiac-anatomy-subcostal-4-chamber-echo-plane-d6a38567d2d24cb2acfb5f5c563e9651',
    },
    pins: [
      {
        id: 'sec:heart:ra',
        groupId: 'chambers',
        system: 'vascular',
        number: 1,
        pin2d: [-0.155, 0.945],
        names: { pt: 'Átrio Direito', en: 'Right Atrium', la: 'Atrium dextrum' },
      },
      {
        id: 'sec:heart:rv',
        groupId: 'chambers',
        system: 'vascular',
        number: 2,
        pin2d: [0.052, 1.134],
        names: { pt: 'Ventrículo Direito', en: 'Right Ventricle', la: 'Ventriculus dexter' },
      },
      {
        id: 'sec:heart:la',
        groupId: 'chambers',
        system: 'vascular',
        number: 3,
        pin2d: [-0.086, 0.739],
        names: { pt: 'Átrio Esquerdo', en: 'Left Atrium', la: 'Atrium sinistrum' },
      },
      {
        id: 'sec:heart:lv',
        groupId: 'chambers',
        system: 'vascular',
        number: 4,
        pin2d: [0.178, 0.977],
        names: { pt: 'Ventrículo Esquerdo', en: 'Left Ventricle', la: 'Ventriculus sinister' },
      },
      {
        id: 'sec:heart:interventricular_septum',
        groupId: 'septa_valves',
        system: 'vascular',
        number: 5,
        pin2d: [0.082, 1.043],
        names: {
          pt: 'Septo Interventricular',
          en: 'Interventricular Septum',
          la: 'Septum interventriculare',
        },
      },
      {
        id: 'sec:heart:interatrial_septum',
        groupId: 'septa_valves',
        system: 'vascular',
        number: 6,
        pin2d: [-0.107, 0.879],
        names: {
          pt: 'Septo Interatrial',
          en: 'Interatrial Septum',
          la: 'Septum interatriale',
        },
      },
      {
        id: 'sec:heart:tricuspid_valve',
        groupId: 'septa_valves',
        system: 'vascular',
        number: 7,
        pin2d: [-0.074, 1.023],
        names: {
          pt: 'Valva Tricúspide',
          en: 'Tricuspid Valve',
          la: 'Valva atrioventricularis dextra',
        },
      },
      {
        id: 'sec:heart:mitral_valve',
        groupId: 'septa_valves',
        system: 'vascular',
        number: 8,
        pin2d: [-0.008, 0.85],
        names: {
          pt: 'Valva Mitral (Bicúspide)',
          en: 'Mitral (Bicuspid) Valve',
          la: 'Valva atrioventricularis sinistra',
        },
      },
      {
        id: 'sec:heart:lv_myocardium',
        groupId: 'myocardium_interior',
        system: 'muscular',
        number: 9,
        pin2d: [0.238, 0.87],
        names: {
          pt: 'Miocárdio do Ventrículo Esquerdo',
          en: 'Left Ventricular Myocardium',
          la: 'Myocardium ventriculi sinistri',
        },
      },
      {
        id: 'sec:heart:rv_wall',
        groupId: 'myocardium_interior',
        system: 'muscular',
        number: 10,
        pin2d: [0.037, 1.186],
        names: {
          pt: 'Parede Livre do Ventrículo Direito',
          en: 'Right Ventricular Free Wall',
          la: 'Paries ventriculi dextri',
        },
      },
      {
        id: 'sec:heart:papillary_muscles',
        groupId: 'myocardium_interior',
        system: 'muscular',
        number: 11,
        pin2d: [0.201, 0.921],
        names: {
          pt: 'Músculos Papilares (VE)',
          en: 'Papillary Muscles (LV)',
          la: 'Musculi papillares',
        },
      },
      {
        id: 'sec:heart:chordae_tendineae',
        groupId: 'myocardium_interior',
        system: 'muscular',
        number: 12,
        pin2d: [0.095, 0.877],
        names: {
          pt: 'Cordas Tendíneas',
          en: 'Chordae Tendineae',
          la: 'Chordae tendineae',
        },
      },
      {
        id: 'sec:heart:apex',
        groupId: 'myocardium_interior',
        system: 'vascular',
        number: 13,
        pin2d: [0.268, 1.111],
        names: { pt: 'Ápice Cardíaco', en: 'Cardiac Apex', la: 'Apex cordis' },
      },
      {
        id: 'sec:heart:pulmonary_veins',
        groupId: 'associated_vessels',
        system: 'vascular',
        number: 14,
        pin2d: [0.11, 0.691],
        names: {
          pt: 'Veias Pulmonares (Desembocadura)',
          en: 'Pulmonary Veins (Ostium)',
          la: 'Venae pulmonales',
        },
      },
      {
        id: 'sec:heart:coronary_sinus',
        groupId: 'associated_vessels',
        system: 'vascular',
        number: 15,
        pin2d: [0.117, 0.747],
        names: {
          pt: 'Seio Coronário (Sulco AV Posterior)',
          en: 'Coronary Sinus (Posterior AV Groove)',
          la: 'Sinus coronarius',
        },
      },
      {
        id: 'sec:heart:descending_aorta',
        groupId: 'associated_vessels',
        system: 'vascular',
        number: 16,
        pin2d: [-0.095, 0.628],
        names: {
          pt: 'Aorta Torácica Descendente',
          en: 'Descending Thoracic Aorta',
          la: 'Aorta thoracica descendens',
        },
      },
    ],
  },
  {
    id: 'heart_external',
    title: {
      pt: 'Coração (Anatomia Externa & Coronárias)',
      en: 'Heart (External Anatomy & Coronaries)',
      la: 'Cor (Anatomia Externa et Vasa Coronaria)',
    },
    subtitle: {
      pt: 'Face esternocostal, grandes vasos da base, aurículas e irrigação arterial coronariana.',
      en: 'Sternocostal surface, great vessels of the base, auricles, and coronary arterial supply.',
      la: 'Facies sternocostalis, vasa magna baseos, auriculae et irrigatio coronaria.',
    },
    region: 'thorax_heart',
    type: {
      pt: 'Órgão Isolado',
      en: 'Isolated Organ',
      la: 'Organum Isolatum',
    },
    modelPath: '/models/sections/heart-external.glb',
    thumbnail: '/thumbnails/heart-external.webp',
    tags: [
      'coração',
      'tórax',
      'coronárias',
      'aorta',
      'veia cava',
      'tronco pulmonar',
      'aurícula',
      'ápice',
      'heart',
      'thorax',
      'coronary arteries',
      'aorta',
      'vena cava',
      'pulmonary trunk',
      'auricle',
      'apex',
    ],
    targetHeight: 1.0,
    rotationY: 0,
    defaultCamera: {
      position: [0, 0.9, 1.68],
      target: [0, 0.9, 0],
    },
    credits: {
      title: 'Realistic Human Heart - Diagram',
      author: 'ModoVIs',
      source: 'Sketchfab',
      license: 'Free Standard',
      url: 'https://sketchfab.com/3d-models/realistic-human-heart-diagram-945e078629c4f7d87995950fdc0a581',
    },
    pins: [
      {
        id: 'sec:heart_ext:aortic_arch',
        groupId: 'great_vessels',
        system: 'vascular',
        number: 1,
        pin2d: [0.01, 1.15],
        names: {
          pt: 'Arco da Aorta',
          en: 'Aortic Arch',
          la: 'Arcus aortae',
        },
      },
      {
        id: 'sec:heart_ext:brachiocephalic_trunk',
        groupId: 'great_vessels',
        system: 'vascular',
        number: 2,
        pin2d: [-0.045, 1.22],
        names: {
          pt: 'Tronco Braquiocefálico',
          en: 'Brachiocephalic Trunk',
          la: 'Truncus brachiocephalicus',
        },
      },
      {
        id: 'sec:heart_ext:left_common_carotid',
        groupId: 'great_vessels',
        system: 'vascular',
        number: 3,
        pin2d: [0.01, 1.27],
        names: {
          pt: 'Artéria Carótida Comum Esquerda',
          en: 'Left Common Carotid Artery',
          la: 'Arteria carotis communis sinistra',
        },
      },
      {
        id: 'sec:heart_ext:left_subclavian',
        groupId: 'great_vessels',
        system: 'vascular',
        number: 4,
        pin2d: [0.06, 1.24],
        names: {
          pt: 'Artéria Subclávia Esquerda',
          en: 'Left Subclavian Artery',
          la: 'Arteria subclavia sinistra',
        },
      },
      {
        id: 'sec:heart_ext:ascending_aorta',
        groupId: 'great_vessels',
        system: 'vascular',
        number: 5,
        pin2d: [-0.055, 0.988],
        names: {
          pt: 'Aorta Ascendente',
          en: 'Ascending Aorta',
          la: 'Aorta ascendens',
        },
      },
      {
        id: 'sec:heart_ext:superior_vena_cava',
        groupId: 'great_vessels',
        system: 'vascular',
        number: 6,
        pin2d: [-0.155, 1.1],
        names: {
          pt: 'Veia Cava Superior',
          en: 'Superior Vena Cava',
          la: 'Vena cava superior',
        },
      },
      {
        id: 'sec:heart_ext:pulmonary_trunk',
        groupId: 'great_vessels',
        system: 'vascular',
        number: 7,
        pin2d: [0.039, 0.975],
        names: {
          pt: 'Tronco Pulmonar',
          en: 'Pulmonary Trunk',
          la: 'Truncus pulmonalis',
        },
      },
      {
        id: 'sec:heart_ext:right_auricle',
        groupId: 'sternocostal_chambers',
        system: 'vascular',
        number: 8,
        pin2d: [-0.073, 0.891],
        names: {
          pt: 'Aurícula Direita',
          en: 'Right Auricle',
          la: 'Auricula dextra',
        },
      },
      {
        id: 'sec:heart_ext:right_atrium',
        groupId: 'sternocostal_chambers',
        system: 'vascular',
        number: 9,
        pin2d: [-0.2, 0.82],
        names: {
          pt: 'Átrio Direito',
          en: 'Right Atrium',
          la: 'Atrium dextrum',
        },
      },
      {
        id: 'sec:heart_ext:left_auricle',
        groupId: 'sternocostal_chambers',
        system: 'vascular',
        number: 10,
        pin2d: [0.215, 0.875],
        names: {
          pt: 'Aurícula Esquerda',
          en: 'Left Auricle (Left Atrial Appendage)',
          la: 'Auricula sinistra',
        },
      },
      {
        id: 'sec:heart_ext:right_ventricle',
        groupId: 'sternocostal_chambers',
        system: 'muscular',
        number: 11,
        pin2d: [0.015, 0.79],
        names: {
          pt: 'Ventrículo Direito',
          en: 'Right Ventricle',
          la: 'Ventriculus dexter',
        },
      },
      {
        id: 'sec:heart_ext:left_ventricle',
        groupId: 'sternocostal_chambers',
        system: 'muscular',
        number: 12,
        pin2d: [0.3, 0.68],
        names: {
          pt: 'Ventrículo Esquerdo',
          en: 'Left Ventricle',
          la: 'Ventriculus sinister',
        },
      },
      {
        id: 'sec:heart_ext:apex',
        groupId: 'sternocostal_chambers',
        system: 'muscular',
        number: 13,
        pin2d: [0.27, 0.48],
        names: {
          pt: 'Ápice Cardíaco',
          en: 'Cardiac Apex',
          la: 'Apex cordis',
        },
      },
      {
        id: 'sec:heart_ext:lad',
        groupId: 'coronary_vessels',
        system: 'vascular',
        number: 14,
        pin2d: [0.255, 0.66],
        names: {
          pt: 'Artéria Descendente Anterior (ADA)',
          en: 'Left Anterior Descending Artery (LAD)',
          la: 'Ramus interventricularis anterior',
        },
      },
      {
        id: 'sec:heart_ext:rca',
        groupId: 'coronary_vessels',
        system: 'vascular',
        number: 15,
        pin2d: [-0.106, 0.811],
        names: {
          pt: 'Artéria Coronária Direita (ACD)',
          en: 'Right Coronary Artery (RCA)',
          la: 'Arteria coronaria dextra',
        },
      },
      {
        id: 'sec:heart_ext:great_cardiac_vein',
        groupId: 'coronary_vessels',
        system: 'vascular',
        number: 16,
        pin2d: [0.24, 0.76],
        names: {
          pt: 'Veia Cardíaca Magna',
          en: 'Great Cardiac Vein',
          la: 'Vena cardiaca magna',
        },
      },
    ],
  },
  {
    id: 'kidney_coronal',
    title: {
      pt: 'Rim (Corte Coronal)',
      en: 'Kidney (Coronal Section)',
      la: 'Ren (Sectio Coronalis)',
    },
    subtitle: {
      pt: 'Córtex, pirâmides renais, cálices, pelve renal e vasos do hilo em corte coronal.',
      en: 'Cortex, renal pyramids, calyces, renal pelvis, and hilar vessels in coronal section.',
      la: 'Cortex, pyramides renales, calices, pelvis renalis et vasa hili in sectione coronali.',
    },
    region: 'abdomen_pelvis',
    type: {
      pt: 'Corte Coronal',
      en: 'Coronal Section',
      la: 'Sectio Coronalis',
    },
    modelPath: '/models/sections/kidney-coronal.glb',
    thumbnail: '/thumbnails/kidney-coronal.webp',
    tags: [
      'rim',
      'renal',
      'urinário',
      'córtex',
      'medula',
      'pirâmide renal',
      'cálice',
      'pelve renal',
      'hilo',
      'ureter',
      'abdome',
      'kidney',
      'urinary',
      'cortex',
      'medulla',
      'pyramid',
      'calyx',
      'renal pelvis',
      'hilum',
      'abdomen',
    ],
    targetHeight: 1.0,
    rotationX: 0.1481,
    rotationY: 0.5866,
    rotationZ: -0.0824,
    materialTuning: {
      minRoughness: 0.2,
      envMapIntensity: 0.95,
      vertexColorGamma: 1.72,
      vertexColorSaturation: 1.28,
    },
    defaultCamera: {
      position: [0, 0.88, 1.46],
      target: [0, 0.88, 0],
    },
    credits: {
      title: 'Kidney Cross-section',
      author: 'thunderpig',
      source: 'Sketchfab',
      license: 'CC BY 4.0',
      url: 'https://sketchfab.com/3d-models/kidney-cross-section-b59cc02d4e964af7a2c1fcb0001919d8',
    },
    pins: [
      {
        id: 'sec:kidney:superior-pole',
        groupId: 'external_morphology',
        system: 'organs',
        number: 1,
        pin2d: [-0.08, 1.3],
        names: {
          pt: 'Polo superior',
          en: 'Superior pole',
          la: 'Polus superior',
        },
      },
      {
        id: 'sec:kidney:inferior-pole',
        groupId: 'external_morphology',
        system: 'organs',
        number: 2,
        pin2d: [-0.06, 0.7],
        names: {
          pt: 'Polo inferior',
          en: 'Inferior pole',
          la: 'Polus inferior',
        },
      },
      {
        id: 'sec:kidney:fibrous-capsule',
        groupId: 'external_morphology',
        system: 'organs',
        number: 3,
        pin2d: [-0.28, 1.04],
        names: {
          pt: 'Cápsula fibrosa e Margem lateral',
          en: 'Fibrous capsule & Lateral border',
          la: 'Capsula fibrosa et Margo lateralis',
        },
      },
      {
        id: 'sec:kidney:hilum',
        groupId: 'external_morphology',
        system: 'organs',
        number: 4,
        pin2d: [0.1, 1.07],
        names: {
          pt: 'Hilo renal e Margem medial',
          en: 'Renal hilum & Medial border',
          la: 'Hilum renale et Margo medialis',
        },
      },
      {
        id: 'sec:kidney:adrenal-gland',
        groupId: 'external_morphology',
        system: 'organs',
        number: 5,
        pin2d: [0.21, 1.27],
        names: {
          pt: 'Glândula suprarrenal (Adrenal)',
          en: 'Adrenal (suprarenal) gland',
          la: 'Glandula suprarenalis',
        },
      },
      {
        id: 'sec:kidney:cortex',
        groupId: 'parenchyma',
        system: 'organs',
        number: 6,
        pin2d: [-0.19, 0.76],
        names: {
          pt: 'Córtex renal',
          en: 'Renal cortex',
          la: 'Cortex renalis',
        },
      },
      {
        id: 'sec:kidney:pyramid',
        groupId: 'parenchyma',
        system: 'organs',
        number: 7,
        pin2d: [-0.04, 0.79],
        names: {
          pt: 'Pirâmide renal (Medula)',
          en: 'Renal pyramid (Medulla)',
          la: 'Pyramis renalis (Medulla renalis)',
        },
      },
      {
        id: 'sec:kidney:column',
        groupId: 'parenchyma',
        system: 'organs',
        number: 8,
        pin2d: [-0.17, 1.07],
        names: {
          pt: 'Coluna renal (de Bertin)',
          en: 'Renal column (of Bertin)',
          la: 'Columna renalis',
        },
      },
      {
        id: 'sec:kidney:papilla',
        groupId: 'parenchyma',
        system: 'organs',
        number: 9,
        pin2d: [-0.13, 0.98],
        names: {
          pt: 'Papila renal',
          en: 'Renal papilla',
          la: 'Papilla renalis',
        },
      },
      {
        id: 'sec:kidney:minor-calyx',
        groupId: 'collecting_system',
        system: 'organs',
        number: 10,
        pin2d: [0.01, 1.19],
        names: {
          pt: 'Cálice renal menor',
          en: 'Minor renal calyx',
          la: 'Calix renalis minor',
        },
      },
      {
        id: 'sec:kidney:major-calyx',
        groupId: 'collecting_system',
        system: 'organs',
        number: 11,
        pin2d: [-0.06, 1.08],
        names: {
          pt: 'Cálice renal maior',
          en: 'Major renal calyx',
          la: 'Calix renalis major',
        },
      },
      {
        id: 'sec:kidney:renal-sinus',
        groupId: 'collecting_system',
        system: 'organs',
        number: 12,
        pin2d: [0.0, 0.98],
        names: {
          pt: 'Seio renal',
          en: 'Renal sinus',
          la: 'Sinus renalis',
        },
      },
      {
        id: 'sec:kidney:pelvis',
        groupId: 'collecting_system',
        system: 'organs',
        number: 13,
        pin2d: [0.12, 0.97],
        names: {
          pt: 'Pelve renal (Bacinete)',
          en: 'Renal pelvis',
          la: 'Pelvis renalis',
        },
      },
      {
        id: 'sec:kidney:ureter',
        groupId: 'collecting_system',
        system: 'organs',
        number: 14,
        pin2d: [0.22, 0.78],
        names: {
          pt: 'Ureter (porção proximal)',
          en: 'Ureter (proximal segment)',
          la: 'Ureter',
        },
      },
      {
        id: 'sec:kidney:renal-artery',
        groupId: 'renal_vasculature',
        system: 'vascular',
        number: 15,
        pin2d: [0.16, 1.02],
        names: {
          pt: 'Artéria renal e Ramos segmentares',
          en: 'Renal artery & Segmental branches',
          la: 'Arteria renalis et Rami segmentales',
        },
      },
      {
        id: 'sec:kidney:interlobar-artery',
        groupId: 'renal_vasculature',
        system: 'vascular',
        number: 16,
        pin2d: [-0.07, 0.93],
        names: {
          pt: 'Artéria interlobar',
          en: 'Interlobar artery',
          la: 'Arteria interlobaris',
        },
      },
      {
        id: 'sec:kidney:arcuate-artery',
        groupId: 'renal_vasculature',
        system: 'vascular',
        number: 17,
        pin2d: [-0.14, 1.22],
        names: {
          pt: 'Artéria arqueada',
          en: 'Arcuate artery',
          la: 'Arteria arcuata',
        },
      },
      {
        id: 'sec:kidney:interlobular-artery',
        groupId: 'renal_vasculature',
        system: 'vascular',
        number: 18,
        pin2d: [-0.24, 1.16],
        names: {
          pt: 'Artérias interlobulares (Radiadas corticais)',
          en: 'Interlobular (cortical radiate) arteries',
          la: 'Arteriae interlobulares (radiatae corticales)',
        },
      },
    ],
  },
  {
    id: 'airways_lungs',
    title: {
      pt: 'Vias Aéreas e Pulmões (Árvore Brônquica)',
      en: 'Airways & Lungs (Bronchial Tree)',
      la: 'Viae Respiratoriae et Pulmones',
    },
    subtitle: {
      pt: 'Laringe, traqueia, carina, árvore brônquica interna e lobos pulmonares com transparência.',
      en: 'Larynx, trachea, carina, internal bronchial tree, and pulmonary lobes with translucent lungs.',
      la: 'Larynx, trachea, carina, arbor bronchialis et lobi pulmonales.',
    },
    region: 'thorax_heart',
    type: {
      pt: 'Anatomia Interna Translúcida',
      en: 'Translucent Internal Anatomy',
      la: 'Anatomia Interna Translucida',
    },
    modelPath: '/models/sections/airways-lungs.glb',
    thumbnail: '/thumbnails/airways-lungs.webp',
    pinOcclusion: false,
    tags: [
      'respiratório',
      'traqueia',
      'carina',
      'brônquio',
      'árvore brônquica',
      'pulmão',
      'lobos pulmonares',
      'fissura',
      'laringe',
      'tireoide',
      'hioide',
      'tórax',
      'respiratory',
      'trachea',
      'bronchus',
      'bronchial tree',
      'lung',
      'larynx',
      'thorax',
    ],
    targetHeight: 1.0,
    rotationX: 0,
    rotationY: 0,
    rotationZ: 0,
    materialTuning: {
      minRoughness: 0.3,
      envMapIntensity: 0.95,
      vertexColorGamma: 1.55,
      vertexColorSaturation: 1.45,
    },
    defaultCamera: {
      position: [0, 0.9, 1.42],
      target: [0, 0.9, 0],
    },
    credits: {
      title: 'Anatomy of the airways',
      author: 'E-learning UMCG',
      source: 'Sketchfab',
      license: 'CC BY-NC-SA 4.0',
      url: 'https://sketchfab.com/3d-models/anatomy-of-the-airways-ad7d7e16b98f421db0cda79f265fcc8d',
    },
    pins: [
      {
        id: 'sec:airways:hyoid-membrane',
        groupId: 'larynx_thyroid',
        system: 'skeletal',
        number: 1,
        pin2d: [-0.02, 1.34],
        names: {
          pt: 'Osso hioide e Membrana tireo-hioidea',
          en: 'Hyoid bone & Thyrohyoid membrane',
          la: 'Os hyoideum et Membrana thyrohyoidea',
        },
      },
      {
        id: 'sec:airways:thyroid-cartilage',
        groupId: 'larynx_thyroid',
        system: 'skeletal',
        number: 2,
        pin2d: [-0.03, 1.285],
        names: {
          pt: 'Cartilagem tireoide (Proeminência laríngea)',
          en: 'Thyroid cartilage (Laryngeal prominence)',
          la: 'Cartilago thyroidea',
        },
      },
      {
        id: 'sec:airways:cricoid-cartilage',
        groupId: 'larynx_thyroid',
        system: 'skeletal',
        number: 3,
        pin2d: [-0.02, 1.23],
        names: {
          pt: 'Cartilagem cricoide e Membrana cricotireóidea',
          en: 'Cricoid cartilage & Cricothyroid membrane',
          la: 'Cartilago cricoidea et Ligamentum cricothyroideum',
        },
      },
      {
        id: 'sec:airways:thyroid-gland',
        groupId: 'larynx_thyroid',
        system: 'organs',
        number: 4,
        pin2d: [0.02, 1.215],
        names: {
          pt: 'Glândula tireoide',
          en: 'Thyroid gland',
          la: 'Glandula thyroidea',
        },
      },
      {
        id: 'sec:airways:trachea',
        groupId: 'trachea_bronchi',
        system: 'organs',
        number: 5,
        pin2d: [-0.02, 1.09],
        names: {
          pt: 'Traqueia (Cartilagens e Músculo traqueal)',
          en: 'Trachea (Cartilages & Trachealis muscle)',
          la: 'Trachea (Cartilagines et Musculus trachealis)',
        },
      },
      {
        id: 'sec:airways:carina',
        groupId: 'trachea_bronchi',
        system: 'organs',
        number: 6,
        pin2d: [-0.02, 0.96],
        raycastIgnoreTransparent: true,
        names: {
          pt: 'Carina da traqueia',
          en: 'Carina of trachea',
          la: 'Carina tracheae',
        },
      },
      {
        id: 'sec:airways:right-main-bronchus',
        groupId: 'trachea_bronchi',
        system: 'organs',
        number: 7,
        pin2d: [-0.08, 0.91],
        raycastIgnoreTransparent: true,
        names: {
          pt: 'Brônquio principal direito',
          en: 'Right main bronchus',
          la: 'Bronchus principalis dexter',
        },
      },
      {
        id: 'sec:airways:left-main-bronchus',
        groupId: 'trachea_bronchi',
        system: 'organs',
        number: 8,
        pin2d: [0.06, 0.9],
        raycastIgnoreTransparent: true,
        names: {
          pt: 'Brônquio principal esquerdo',
          en: 'Left main bronchus',
          la: 'Bronchus principalis sinister',
        },
      },
      {
        id: 'sec:airways:right-upper-lobar',
        groupId: 'trachea_bronchi',
        system: 'organs',
        number: 9,
        pin2d: [-0.13, 0.97],
        raycastIgnoreTransparent: true,
        names: {
          pt: 'Brônquio lobar superior direito',
          en: 'Right superior lobar bronchus',
          la: 'Bronchus lobaris superior dexter',
        },
      },
      {
        id: 'sec:airways:right-middle-lobar',
        groupId: 'trachea_bronchi',
        system: 'organs',
        number: 10,
        pin2d: [-0.15, 0.825],
        raycastIgnoreTransparent: true,
        names: {
          pt: 'Brônquio lobar médio direito',
          en: 'Right middle lobar bronchus',
          la: 'Bronchus lobaris medius dexter',
        },
      },
      {
        id: 'sec:airways:right-lower-lobar',
        groupId: 'trachea_bronchi',
        system: 'organs',
        number: 11,
        pin2d: [-0.135, 0.74],
        raycastIgnoreTransparent: true,
        names: {
          pt: 'Brônquio lobar inferior direito',
          en: 'Right inferior lobar bronchus',
          la: 'Bronchus lobaris inferior dexter',
        },
      },
      {
        id: 'sec:airways:left-upper-lobar',
        groupId: 'trachea_bronchi',
        system: 'organs',
        number: 12,
        pin2d: [0.13, 0.94],
        raycastIgnoreTransparent: true,
        names: {
          pt: 'Brônquio lobar superior esquerdo',
          en: 'Left superior lobar bronchus',
          la: 'Bronchus lobaris superior sinister',
        },
      },
      {
        id: 'sec:airways:left-lower-lobar',
        groupId: 'trachea_bronchi',
        system: 'organs',
        number: 13,
        pin2d: [0.175, 0.805],
        raycastIgnoreTransparent: true,
        names: {
          pt: 'Brônquio lobar inferior esquerdo',
          en: 'Left inferior lobar bronchus',
          la: 'Bronchus lobaris inferior sinister',
        },
      },
      {
        id: 'sec:airways:segmental-bronchi',
        groupId: 'distal_airways',
        system: 'organs',
        number: 14,
        pin2d: [-0.24, 0.765],
        raycastIgnoreTransparent: true,
        names: {
          pt: 'Brônquios segmentares (Terciários)',
          en: 'Segmental (tertiary) bronchi',
          la: 'Bronchi segmentales',
        },
      },
      {
        id: 'sec:airways:alveolar-sacs',
        groupId: 'distal_airways',
        system: 'organs',
        number: 15,
        pin2d: [0.2, 1.065],
        raycastIgnoreTransparent: true,
        names: {
          pt: 'Sacos alveolares (Ácino pulmonar)',
          en: 'Alveolar sacs (Pulmonary acinus)',
          la: 'Sacculi alveolares',
        },
      },
      {
        id: 'sec:airways:lung-apex',
        groupId: 'lungs_lobes',
        system: 'organs',
        number: 16,
        pin2d: [-0.12, 1.18],
        names: {
          pt: 'Ápice pulmonar e Cúpula pleural',
          en: 'Apex of lung & Cervical pleura',
          la: 'Apex pulmonis et Cupula pleurae',
        },
      },
      {
        id: 'sec:airways:right-upper-lobe',
        groupId: 'lungs_lobes',
        system: 'organs',
        number: 17,
        pin2d: [-0.26, 1.04],
        names: {
          pt: 'Lobo superior do pulmão direito',
          en: 'Right superior lobe',
          la: 'Lobus superior pulmonis dextri',
        },
      },
      {
        id: 'sec:airways:horizontal-fissure',
        groupId: 'lungs_lobes',
        system: 'organs',
        number: 18,
        pin2d: [-0.32, 0.86],
        names: {
          pt: 'Fissura horizontal (Pulmão direito)',
          en: 'Horizontal fissure (Right lung)',
          la: 'Fissura horizontalis pulmonis dextri',
        },
      },
      {
        id: 'sec:airways:right-middle-lobe',
        groupId: 'lungs_lobes',
        system: 'organs',
        number: 19,
        pin2d: [-0.33, 0.72],
        names: {
          pt: 'Lobo médio do pulmão direito',
          en: 'Right middle lobe',
          la: 'Lobus medius pulmonis dextri',
        },
      },
      {
        id: 'sec:airways:right-lower-lobe',
        groupId: 'lungs_lobes',
        system: 'organs',
        number: 20,
        pin2d: [-0.3, 0.57],
        names: {
          pt: 'Lobo inferior e Fissura oblíqua direita',
          en: 'Right inferior lobe & Oblique fissure',
          la: 'Lobus inferior et Fissura obliqua dextra',
        },
      },
      {
        id: 'sec:airways:lung-base',
        groupId: 'lungs_lobes',
        system: 'organs',
        number: 21,
        pin2d: [-0.15, 0.48],
        names: {
          pt: 'Base pulmonar (Face diafragmática) e Recesso costodiafragmático',
          en: 'Base of lung & Costodiaphragmatic recess',
          la: 'Basis pulmonis et Recessus costodiaphragmaticus',
        },
      },
      {
        id: 'sec:airways:cardiac-notch',
        groupId: 'lungs_lobes',
        system: 'organs',
        number: 22,
        pin2d: [0.08, 0.76],
        names: {
          pt: 'Incisura cardíaca (Pulmão esquerdo)',
          en: 'Cardiac notch (Left lung)',
          la: 'Incisura cardiaca pulmonis sinistri',
        },
      },
      {
        id: 'sec:airways:lingula',
        groupId: 'lungs_lobes',
        system: 'organs',
        number: 23,
        pin2d: [0.1, 0.65],
        names: {
          pt: 'Língula pulmonar',
          en: 'Lingula of left lung',
          la: 'Lingula pulmonis sinistri',
        },
      },
      {
        id: 'sec:airways:left-lower-lobe',
        groupId: 'lungs_lobes',
        system: 'organs',
        number: 24,
        pin2d: [0.3, 0.65],
        names: {
          pt: 'Lobo inferior e Fissura oblíqua esquerda',
          en: 'Left inferior lobe & Oblique fissure',
          la: 'Lobus inferior et Fissura obliqua sinistra',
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
