export interface PublicationLink {
  label: string;
  href: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  venueShort?: string;
  year: number;
  preview: string;
  summary: string;
  highlighted?: boolean;
  links: PublicationLink[];
  bibtex: string;
}

export const SELF_AUTHOR = 'Saurabh Koju';

export const PUBLICATIONS: Publication[] = [
  {
    id: 'koju2027surgtransfer',
    title:
      'SurgTransfer: Multi-Step Latent Action Modeling for Action Transfer in Surgical World Model',
    authors: [
      'Saurabh Koju*',
      'Love Panta*',
      'Deepak Thapa',
      'Rudra P. K. Poudel',
      'Prajwal Ghimire',
      'Angus Watson',
      'Yash Raj Shrestha',
      'Prashnna Kumar Gyawali',
      'Binod Bhattarai',
    ],
    venue:
      'IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)',
    venueShort: 'WACV 2027',
    year: 2027,
    preview: '/assets/img/publication_preview/surgtransfer.png',
    summary:
      'A multi-step latent action modeling framework that learns context-invariant, composable actions from unlabeled surgical videos and transfers them across novel surgical contexts.',
    highlighted: true,
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2611.05443v1' },
      {
        label: 'code',
        href: 'https://github.com/bhattarailab/Surgical-Vision-World-Model',
      },
    ],
    bibtex: `@inproceedings{koju2027surgtransfer,
  title={SurgTransfer: Multi-Step Latent Action Modeling for Action Transfer in Surgical World Model},
  author={Koju, Saurabh and Panta, Love and Thapa, Deepak and Poudel, Rudra P. K. and Ghimire, Prajwal and Watson, Angus and Shrestha, Yash Raj and Gyawali, Prashnna Kumar and Bhattarai, Binod},
  booktitle={Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)},
  year={2027},
  eprint={2611.05443},
  archivePrefix={arXiv},
  primaryClass={cs.CV}
}`,
  },
  {
    id: 'alapatt2026sagescriticalviewsafety',
    title:
      'The SAGES Critical View of Safety Challenge: A Global Benchmark for AI-Assisted Surgical Quality Assessment',
    authors: [
      'Deepak Alapatt',
      'Jennifer Eckhoff',
      'Zhiliang Lyu',
      'Yutong Ban',
      'Jean-Paul Mazellier',
      'Sarah Choksi',
      'Kunyi Yang',
      'Po-Hsing Chiang',
      'Noemi Zorzetti',
      'Samuele Cannas',
      'Daniel Neimark',
      'Omri Bar',
      'Amine Yamlahi',
      'Jakob Hennighausen',
      'Xiaohan Wang',
      'Rui Li',
      'Long Liang',
      'Yuxian Wang',
      'Saurabh Koju',
      'Binod Bhattarai',
      'Tim Jaspers',
      'Zhehua Mao',
      'Anjana Wijekoon',
      'Jun Ma',
      'Yinan Xu',
      'Zhilong Weng',
      'Ammar M. Okran',
      'Hatem A. Rashwan',
      'Boyang Shen',
      'Kaixiang Yang',
      'Yutao Zhang',
      'Hao Wang',
      '2024 CVS Challenge Consortium',
      'Quanzheng Li',
      'Filippo Filicori',
      'Xiang Li',
      'Pietro Mascagni',
      'Daniel A. Hashimoto',
      'Guy Rosman',
      'Ozanan Meireles',
      'Nicolas Padoy',
    ],
    venue: 'arXiv preprint',
    venueShort: 'arXiv 2026',
    year: 2026,
    preview: '/assets/img/publication_preview/challenge.png',
    summary:
      'A global benchmark across 54 institutions and 24 countries evaluating AI-assisted Critical View of Safety assessment in laparoscopic cholecystectomy.',
    highlighted: false,
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2509.17100' }],
    bibtex: `@misc{alapatt2026sagescriticalviewsafety,
  title={The SAGES Critical View of Safety Challenge: A Global Benchmark for AI-Assisted Surgical Quality Assessment},
  author={Deepak Alapatt and Jennifer Eckhoff and Zhiliang Lyu and Yutong Ban and Jean-Paul Mazellier and Sarah Choksi and Kunyi Yang and Po-Hsing Chiang and Noemi Zorzetti and Samuele Cannas and Daniel Neimark and Omri Bar and Amine Yamlahi and Jakob Hennighausen and Xiaohan Wang and Rui Li and Long Liang and Yuxian Wang and Saurabh Koju and Binod Bhattarai and Tim Jaspers and Zhehua Mao and Anjana Wijekoon and Jun Ma and Yinan Xu and Zhilong Weng and Ammar M. Okran and Hatem A. Rashwan and Boyang Shen and Kaixiang Yang and Yutao Zhang and Hao Wang and 2024 CVS Challenge Consortium and Quanzheng Li and Filippo Filicori and Xiang Li and Pietro Mascagni and Daniel A. Hashimoto and Guy Rosman and Ozanan Meireles and Nicolas Padoy},
  year={2026},
  eprint={2509.17100},
  archivePrefix={arXiv},
  primaryClass={cs.CV}
}`,
  },
  {
    id: 'koju2025surgical',
    title: 'Surgical Vision World Model',
    authors: [
      'Saurabh Koju',
      'Saurav Bastola',
      'Prashant Shrestha',
      'Sanskar Amgain',
      'Yash Raj Shrestha',
      'Rudra P. K. Poudel',
      'Binod Bhattarai',
    ],
    venue: 'MICCAI Workshop on Data Engineering in Medical Imaging (DEMI)',
    venueShort: 'MICCAI DEMI 2025',
    year: 2025,
    preview: '/assets/img/publication_preview/surg_wm.png',
    summary:
      'Introduces SurgWM, an interactive surgical vision world model that infers latent actions directly from unlabeled surgical videos for action-controllable simulation.',
    highlighted: true,
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2503.02904v2' },
      { label: 'DOI', href: 'https://doi.org/10.1007/978-3-032-08009-7_1' },
    ],
    bibtex: `@inproceedings{koju2025surgical,
  title={Surgical vision world model},
  author={Koju, Saurabh and Bastola, Saurav and Shrestha, Prashant and Amgain, Sanskar and Shrestha, Yash Raj and Poudel, Rudra PK and Bhattarai, Binod},
  booktitle={MICCAI Workshop on Data Engineering in Medical Imaging},
  pages={1--10},
  year={2025},
  organization={Springer},
  doi={10.1007/978-3-032-08009-7_1}
}`,
  },
];
