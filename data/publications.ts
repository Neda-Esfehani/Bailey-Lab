/**
 * Publications.
 *
 * Selected papers on which Dr. Swneke D. Bailey is first, last or second-to-last
 * author, chosen for relevance to the lab's current research (cancer genomics,
 * epigenomics and gene regulation). Author lists and DOIs are taken from PubMed.
 * Lab members are wrapped in ** ** so they render in bold.
 *
 * To add a paper, append an object to `publications`. Order does not matter:
 * `publicationsByYear()` groups and sorts them for the /publications page.
 * Mark the papers you want on the homepage with `featured: true`.
 */

export type Publication = {
  id: string;
  title: string;
  /** Full author string as it should be displayed. Use ** ** around lab members if you want them bold — see PublicationItem. */
  authors: string;
  journal: string;
  year: number;
  /** Bare DOI, e.g. '10.1038/s41586-000-00000-0'. Rendered as a doi.org link. */
  doi?: string;
  pubmedUrl?: string;
  /** Path to a PDF in /public, or an external URL. */
  pdfUrl?: string;
  /** Optional note, e.g. 'Preprint', 'Co-first authors'. */
  note?: string;
  featured?: boolean;
  /** Small picture shown in front of the paper on the Publications page (path in /public). */
  image?: string;
  /** Short description of `image` for screen readers. */
  imageAlt?: string;
  /**
   * Set when `image` is a figure from the paper itself: the credit line shown under it,
   * e.g. 'Figure 1, CC BY 4.0'. Only use figures from papers whose licence allows reuse.
   * Leave unset for the lab's own illustrative artwork.
   */
  imageCredit?: string;
};

export const publications: Publication[] = [
  {
    id: 'pub-2026-tf-footprints',
    image: '/images/publications/pub-2026-tf-footprints-summary.jpg',
    imageAlt:
      'Diagram: a transcription factor bound in a nucleosome-free region next to a non-coding variant, with sequencing, 3D chromatin and footprint data converging on it',
    title:
      'In the footsteps of transcription factors: interpreting non-coding variation for disease diagnosis and patient stratification',
    authors:
      '**Gnanapragasam A**, **White KH**, Jawhar W, **Kirbizakis E**, Garzia L, **Bailey SD**',
    journal: 'Epigenomics',
    year: 2026,
    doi: '10.1080/17501911.2026.2771696',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/43109167/',
    note: 'Review',
    featured: true,
  },
  {
    id: 'pub-2026-histrader',
    image: '/images/publications/pub-2026-histrader-summary.jpg',
    imageAlt:
      'Diagram: a broad histone-mark peak with a central dip, narrowed to the nucleosome-free region where a transcription factor binds',
    title:
      'HisTrader identifies nucleosome-free regions within ChIP-based profiling of histone post-translational modifications',
    authors:
      '**Kirbizakis E**, **Yan Y**, **Gnanapragasam A**, **Cavalcante de Moura J**, Zhang X, **Bailey SD**',
    journal: 'Cell Reports Methods',
    year: 2026,
    doi: '10.1016/j.crmeth.2026.101607',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/42759522/',
    featured: true,
  },
  {
    id: 'pub-2024-uxs1',
    image: '/images/publications/pub-2024-uxs1-summary.jpg',
    imageAlt:
      'Diagram: many candidate risk variants narrowed to one promoter variant of UXS1 that creates a transcription factor binding site and raises expression',
    title:
      'HiChIP-Based Epigenomic Footprinting Identifies a Promoter Variant of UXS1 That Confers Genetic Susceptibility to Gastroesophageal Cancer',
    authors:
      '**Gnanapragasam A**, **Kirbizakis E**, **Li A**, **White KH**, Mortenson KL, **Cavalcante de Moura J**, Jawhar W, **Yan Y**, … Ferri L, Zhang X, **Bailey SD**',
    journal: 'Cancer Research',
    year: 2024,
    doi: '10.1158/0008-5472.CAN-23-2397',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/38748784/',
    featured: true,
  },
  {
    id: 'pub-2024-enhancer-duplications',
    image: '/images/publications/pub-2024-enhancer-duplications-summary.jpg',
    imageAlt:
      'Diagram: a tandemly duplicated enhancer cluster loops over two genes to activate NET1',
    title: 'Chromatin interaction maps identify oncogenic targets of enhancer duplications in cancer',
    authors: 'Song Y, Li F, Wang S, Wang Y, Lai C, Chen L, Jiang N, Li J, Chen X, **Bailey SD**, Zhang X',
    journal: 'Genome Research',
    year: 2024,
    doi: '10.1101/gr.278418.123',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/39424324/',
  },
  {
    id: 'pub-2021-sox2-enhancer',
    image: '/images/publications/pub-2021-sox2-enhancer-summary.jpg',
    imageAlt:
      'Diagram: amplified copies of SOX2 and its enhancer e1, with e1 looping to drive SOX2 expression',
    title:
      'A predominant enhancer co-amplified with the SOX2 oncogene is necessary and sufficient for its expression in squamous cancer',
    authors: 'Liu Y, Wu Z, Zhou J, Ramadurai DKA, Mortenson KL, … Bass AJ, **Bailey SD**, Zhang X',
    journal: 'Nature Communications',
    year: 2021,
    doi: '10.1038/s41467-021-27055-4',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/34880227/',
  },
  {
    id: 'pub-2020-klf5-looping',
    image: '/images/publications/pub-2020-klf5-looping-summary.jpg',
    imageAlt:
      'Diagram: several distal KLF5-bound elements converge through chromatin loops on a single target gene',
    title: 'Chromatin Looping Shapes KLF5-Dependent Transcriptional Programs in Human Epithelial Cancers',
    authors: 'Liu Y, Guo B, Aguilera-Jimenez E, Chu VS, Zhou J, … Choi PS, **Bailey SD**, Zhang X',
    journal: 'Cancer Research',
    year: 2020,
    doi: '10.1158/0008-5472.CAN-20-1287',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/33115806/',
  },
  {
    id: 'pub-2016-esr1',
    image: '/images/publications/pub-2016-esr1-summary.jpg',
    imageAlt:
      'Diagram: somatic mutations and an inherited variant across a set of regulatory elements converge to increase ESR1 expression',
    title:
      'Noncoding somatic and inherited single-nucleotide variants converge to promote ESR1 expression in breast cancer',
    authors: '**Bailey SD**, Desai K, Kron KJ, Mazrooei P, Sinnott-Armstrong NA, … Sallari RC, Lupien M',
    journal: 'Nature Genetics',
    year: 2016,
    doi: '10.1038/ng.3650',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/27571262/',
  },
  {
    id: 'pub-2015-znf143',
    image: '/images/publications/pub-2015-znf143-summary.jpg',
    imageAlt:
      'Diagram: ZNF143 bound at a gene promoter, anchoring a chromatin loop to a distal regulatory element',
    title: 'ZNF143 provides sequence specificity to secure chromatin interactions at gene promoters',
    authors: '**Bailey SD**, Zhang X, Desai K, Aid M, Corradin O, … Haibe-Kains B, Lupien M',
    journal: 'Nature Communications',
    year: 2015,
    doi: '10.1038/ncomms7186',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/25645053/',
  },
  {
    id: 'pub-2015-abc',
    image: '/images/publications/pub-2015-abc-summary.jpg',
    imageAlt:
      'Diagram: at a heterozygous variant, a transcription factor binds one allele, giving many more ChIP-seq reads for that allele',
    title:
      'ABC: a tool to identify SNVs causing allele-specific transcription factor binding from ChIP-Seq experiments',
    authors: '**Bailey SD**, Virtanen C, Haibe-Kains B, Lupien M',
    journal: 'Bioinformatics',
    year: 2015,
    doi: '10.1093/bioinformatics/btv321',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/25995231/',
  },
];

/** Publications grouped by year, newest year first. */
export function publicationsByYear(): { year: number; items: Publication[] }[] {
  const years = Array.from(new Set(publications.map((p) => p.year))).sort(
    (a, b) => b - a,
  );
  return years.map((year) => ({
    year,
    items: publications.filter((p) => p.year === year),
  }));
}

/** The three papers highlighted on the homepage. */
export const featuredPublications: Publication[] = publications
  .filter((p) => p.featured)
  .slice(0, 3);
