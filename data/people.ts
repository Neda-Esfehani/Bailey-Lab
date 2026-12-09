/**
 * Lab members.
 *

 *
 * To add a member:
 *   1. Drop a square photo (≥600×600, .jpg or .webp) in /public/images/people/
 *   2. Add an object below with `photo: '/images/people/<filename>'`
 *   3. Set `group` to one of the PersonGroup values — that decides the section
 *      it appears in on /people.
 */

export type PersonGroup =
  | 'pi'
  | 'postdoc'
  | 'graduate'
  | 'staff'
  | 'undergraduate'
  | 'alumni';

export type Person = {
  /** Stable unique key. */
  id: string;
  name: string;
  /** Job title, e.g. 'Postdoctoral Fellow'. */
  role: string;
  group: PersonGroup;
  /** Path under /public, e.g. '/images/people/jane-doe.jpg'. Omit for a placeholder avatar. */
  photo?: string;
  /** Optional image shown on hover with a smooth 3D flip. */
  hoverPhoto?: string;
  /** 1–3 sentences. */
  bio?: string;
  /** Short keyword list rendered as tags. */
  interests?: string[];
  email?: string;
  linkedin?: string;
  scholar?: string;
  website?: string;
  github?: string;
  /** Alumni only: where they went next. */
  currentPosition?: string;
  tenure?: string;
};

/** Section headings and intro copy for /people, in display order. */
export const personGroups: {
  id: PersonGroup;
  title: string;
  description?: string;
}[] = [
  { id: 'pi', title: 'Principal Investigator' },
  { id: 'postdoc', title: 'Postdoctoral Fellows' },
  { id: 'graduate', title: 'Graduate Students' },
  { id: 'staff', title: 'Research Staff' },
  { id: 'undergraduate', title: 'Undergraduate Students' },
  { id: 'alumni', title: 'Alumni' },
];

export const people: Person[] = [
  {
    id: 'principal-investigator',
    name: 'Swneke D. Bailey, PhD',
    role: 'Principal Investigator',
    group: 'pi',
    photo: '/images/people/sven.jpg',
    bio: 'Dr. Swneke Bailey is an Assistant Professor in the Department of Surgery at McGill University and a Scientist in the Cancer Research Program at the Research Institute of the McGill University Health Centre. He received his BSc from McMaster University and his PhD in Human Genetics from McGill University, then completed postdoctoral training in genomics at the Princess Margaret Cancer Centre and the Hospital for Sick Children in Toronto, supported by a CIHR Postdoctoral Fellowship. His lab combines genomics, epigenomics and bioinformatics to understand how noncoding alterations reshape gene regulation in esophageal and gastric cancer.',
    interests: [
      'Cancer Epigenetics',
      'Bioinformatics',
      'Surgical Oncology',
    ],
    email: 'mailto:swneke.bailey@mcgill.ca',
    scholar: 'https://scholar.google.com/citations?hl=en&user=2lMTdfsAAAAJ&view_op=list_works&sortby=pubdate',
    linkedin: 'https://www.linkedin.com/in/swneke-bailey-b31b53145/',
  },

  {
    id: 'postdoc-1',
    name: 'Gerry Shipman',
    role: 'Postdoctoral Fellow',
    group: 'postdoc',
    photo: '/images/people/gerry.jpg',
    interests: ['[Interest]'],
  },

  {
    id: 'grad-1',
    name: 'Eftyhios Kirbizakis (Aki)',
    role: 'PhD Candidate',
    group: 'graduate',
    photo: '/images/people/aki.jpg',
    interests: [
    'Bioinformatics', 
    'Noncoding variation'
    ],
    github: 'https://github.com/5Aki1',
    scholar: 'https://scholar.google.com/citations?user=Yk3o33wAAAAJ&hl=en',
    linkedin: 'https://www.linkedin.com/in/eftyhios-kirbizakis-a6686bb0/',
    email: 'mailto:e.kirbizakis@gmail.com',
  },
  {
    id: 'grad-2',
    name: 'Kyle H. White',
    role: 'PhD Candidate',
    group: 'graduate',
    photo: '/images/people/kyle.jpg',
    bio: 'Catch me on a mountain or lake.',
    tenure: '2023 - Present',
    interests: [
    'CRISPR-technologies',
    'Novel methodology design',
    'ecDNA Mechanisms',
    'Precision medicine'
    ],
    scholar: 'https://scholar.google.com/citations?user=imraPocAAAAJ&hl=en',
    linkedin: 'https://www.linkedin.com/in/kyle-white-529498160/',
    email: 'mailto:kyle.h.white@mail.mcgill.ca'
  },
  {
    id: 'grad-3',
    name: 'Neda Esfehani',
    role: 'PhD Student',
    group: 'graduate',
    photo: '/images/people/neda.jpg',
    tenure: '2026 - Present',
    interests: ['Bioinformatics',
               'Cancer Genomics & Epigenomics',
               ],
  },

   {
    id: 'grad-4',
    name: 'Yufeng Gu',
    role: 'PhD Student',
    group: 'graduate',
    tenure: '2024 - Present',
    photo: '/images/people/yufeng.png',
    bio: "I am a PhD student in Experimental Surgery at McGill University. I received my medical degree and Master's degree and completed surgical residency training in China. My research focuses on the epigenetic regulation of aggressive and metastatic prostate cancer development. Outside the lab, I enjoy hiking, road trips, and everything outdoors!",
    interests: ['Prostate Cancer', 'Epigenetics', 'Treatment Resistance', 'Bioinformatics'],
    email: 'mailto:yufeng.gu@mail.mcgill.ca',
    linkedin: 'https://ca.linkedin.com/in/yufeng-gu-966a18328',
    scholar: 'https://scholar.google.com/citations?user=SlvrblYAAAAJ&hl=en',

  },

  {
    id: 'undergrad-1',
    name: 'Hande Soran',
    role: 'Undergraduate Researcher',
    group: 'undergraduate',
    photo: '/images/people/Hande.jpeg',
    tenure: '2025 - Present',
  },
  {
    id: 'undergrad-2',
    name: 'Dianyang Wang',
    role: 'Undergraduate Researcher',
    group: 'undergraduate',
    photo: '/images/people/dianyang.jpg',
    tenure: '2026 - Present',
  },

  {
    id: 'alumni-1',
    name: 'Ansley Gnanapragasam',
    role: 'Former PhD student',
    group: 'alumni',
    currentPosition: 'Oxford Nanopore Technologies',
    photo: '/images/people/ansley.jpg',
    hoverPhoto: '/images/people/ansley-hover.gif',
    tenure: '2019 - 2026',
  },
  {
    id: 'alumni-2',
    name: 'Jiayin Xie',
    role: 'Former Undergraduate Researcher',
    group: 'alumni',
    currentPosition: 'To be determined...',
    photo: '/images/people/jiayin.jpg',
    tenure: '2024 - 2026',
  },
  
  {
    id: 'alumni-3',
    name: 'Juliana Cavalcante de Moura',
    role: 'Former Research Assistant/Non-Thesis MSc',
    group: 'alumni',
    currentPosition: 'Clinical Coordinator MUHC',
    photo: '/images/people/juliana.jpg',
    tenure: '2020 - 2026',
  },

  {
    id: 'alumni-4',
    name: 'Yifei Yan',
    role: 'Former Post Doctoral Fellow',
    group: 'alumni',
    currentPosition: 'Research Associate McGill University',
    photo: '/images/people/yifei.jpg',
    tenure: '2018 - 2024',
  },

  {
    id: 'alumni-5',
    name: 'Anna Li',
    role: 'Former Undergraduate Researcher',
    group: 'alumni',
    currentPosition: 'MSc Columbia University',
    photo: '/images/people/anna.jpg',
    tenure: '2020 - 2022',
  },
  
];

export const principalInvestigator: Person | undefined = people.find(
  (person) => person.group === 'pi',
);

export function peopleInGroup(group: PersonGroup): Person[] {
  return people.filter((person) => person.group === group);
}

/** Members shown in the homepage team preview (PI first, then the next few). */
export const teamPreview: Person[] = people
  .filter((person) => person.group !== 'alumni')
  .slice(0, 4);
