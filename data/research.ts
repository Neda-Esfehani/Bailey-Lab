/**
 * Research themes.
 *
 * Rendered on the homepage (short form) and the /research page (long form).
 *
 * Draft text based on the lab's published work and stated research aims.
 * Please have Dr. Bailey review the wording before it goes live.
 */

export type ResearchTheme = {
  /** URL fragment used for deep links, e.g. /research#cancer-genomics */
  id: string;
  title: string;
  /** One-line label shown above the title on cards. */
  category: string;
  /** Short summary — homepage cards. Keep to ~2 sentences. */
  description: string;
  /** Long form — /research page. Each string renders as a paragraph. */
  longDescription: string[];
  /** Optional bullet list of approaches / questions. */
  highlights?: string[];
  /**
   * Path to an image in /public/images/research (e.g. '/images/research/genomics.jpg').
   * Leave undefined to render a labelled placeholder instead.
   */
  image?: string;
  imageAlt?: string;
  /** Marks the theme shown in the homepage "Featured research" band. */
  featured?: boolean;
};

export const researchThemes: ResearchTheme[] = [
  {
    id: 'cancer-genomics',
    title: 'Cancer Genomics',
    category: 'Research theme 01',
    description:
      'We sequence tumours from patients with oesophageal and gastric cancer to find the somatic alterations that drive metastasis and resistance to chemotherapy.',
    longDescription: [
      'Cancers of the oesophagus and stomach are often diagnosed late and frequently spread to the peritoneum, where treatment options are limited. Working with the Thoracic and Upper GI Surgery team at the McGill University Health Centre, the lab profiles matched tumour and normal samples from patients to map the somatic mutations, copy-number changes and structural rearrangements present in each tumour.',
      'A central question is which of these alterations actually change how the cancer behaves. We focus on alterations that may promote peritoneal metastasis, and on gene amplifications and extrachromosomal DNA (ecDNA), which can let tumours rapidly increase the dose of oncogenes and adapt under chemotherapy. The goal is to turn these findings into biomarkers and therapeutic targets for patients.',
    ],
    highlights: [
      'Identifying somatic mutations that promote peritoneal metastasis',
      'Gene amplifications and ecDNA in chemoresistance',
      'Whole-genome and targeted sequencing of patient-matched tumour and normal samples',
    ],
    image: '/images/research/cancer-genomics.jpg',
    imageAlt:
      'Circular genome plot of a tumour showing chromosomes, somatic mutation density, copy-number gains and losses, and structural rearrangements',
    featured: true,
  },
  {
    id: 'epigenomics-gene-regulation',
    title: 'Epigenomics & Gene Regulation',
    category: 'Research theme 02',
    description:
      'Most cancer-associated variants fall outside genes. We study how inherited and somatic variants in enhancers and promoters rewire chromatin and gene expression in cancer.',
    longDescription: [
      'Only a small fraction of the genome codes for protein; the rest includes enhancers and promoters that control when and where genes are switched on. Dr. Bailey’s earlier work showed that noncoding somatic and inherited variants can converge on the same regulatory region to drive oncogene expression, and that the transcription factor ZNF143 helps anchor chromatin loops at gene promoters.',
      'The lab now applies these ideas to gastroesophageal cancer. Using H3K27ac HiChIP, we map active enhancers, promoters and the three-dimensional contacts between them, which recently pinpointed a promoter variant of UXS1 that contributes to inherited gastroesophageal cancer risk. We pair this with massively parallel reporter assays (STARR-seq) built from patient tumour chromatin to measure which variant enhancers change regulatory activity, and how variant enhancer loci contribute to metastasis and chemoresistance.',
    ],
    highlights: [
      'Mapping enhancer–promoter contacts with H3K27ac HiChIP',
      'Measuring allele-specific enhancer activity with STARR-seq',
      'Variant enhancer loci in metastasis and chemoresistance',
    ],
    image: '/images/research/epigenomics-gene-regulation.jpg',
    imageAlt:
      'Genome browser view of a chromatin region with a Hi-C contact map, CTCF, ATAC and histone-mark tracks, DNA methylation, genes and enhancer–promoter contacts',
  },
  {
    id: 'computational-cancer-biology',
    title: 'Computational Cancer Biology',
    category: 'Research theme 03',
    description:
      'We build computational methods to interpret noncoding alterations and integrate genomic, epigenomic and clinical data from patient tumours.',
    longDescription: [
      'Linking a noncoding variant to the gene it controls is a hard computational problem. Dr. Bailey co-developed C3D, a tool that predicts three-dimensional interactions between regulatory elements from chromatin accessibility data, and the lab continues to develop bioinformatic approaches for prioritising the noncoding alterations most likely to matter in cancer.',
      'Current work integrates whole-genome sequencing, chromatin conformation (HiChIP), reporter-assay activity and gene expression to connect variants to their target genes and rank candidates for functional follow-up. We also study mutational signatures and tumour evolution across primary tumours and metastases, so that the molecular picture of each cancer can be related back to how patients respond to treatment.',
    ],
    highlights: [
      'Linking noncoding variants to target genes through 3D chromatin contacts',
      'Integrative analysis of sequencing, chromatin and expression data',
      'Mutational signatures and tumour evolution in primary and metastatic disease',
    ],
    image: '/images/research/computational-cancer-biology.jpg',
    imageAlt:
      'Single-cell clustering of tumour cells above a fish plot of clonal evolution through treatment and relapse',
  },
];

/** The theme shown in the homepage "Featured research" band. */
export const featuredTheme: ResearchTheme =
  researchThemes.find((theme) => theme.featured) ?? researchThemes[0];
