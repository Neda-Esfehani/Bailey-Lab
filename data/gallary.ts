/**
 * Lab photo gallery.
 *
 * Add images to public/images/gallery, then add entries below.
 * Newest years appear first.
 */

export type GalleryItem = {
  /** Unique identifier for this photo. */
  id: string;
  year: number;
  /** Example: '/images/gallery/photo-1.jpg' */
  image: string;
  /** Description of the image for accessibility. */
  imageAlt: string;
  /** Text displayed beneath the image. */
  caption: string;
  /** Optional framing controls for photos with a non-landscape composition. */
  imageRatio?: 'square' | 'photo' | 'wide' | 'panorama';
  imagePosition?: string;
};

export type GalleryYearGroup = {
  year: number;
  items: GalleryItem[];
};

export const gallery: GalleryItem[] = [
  {
    id: 'ansley-epigenomics',
    year: 2026,
    image: '/images/gallery/ansley-epigenomics-paper.jpg',
    imageAlt: 'Champagne being poured into glasses in the lab meeting room to celebrate a paper acceptance',
    caption: 'Dr. Ansley’s paper accepted in Epigenomics!',
    imageRatio: 'photo',
    imagePosition: 'center 40%',
  },
  {
    id: 'thoracic-christmas-2026',
    year: 2026,
    image: '/images/gallery/thoracic-surgery-christmas-2026.jpg',
    imageAlt: 'Large group photo at a restaurant during the Thoracic Surgery Christmas party',
    caption: 'Thoracic Surgery Christmas party 2026',
    imageRatio: 'photo',
  },
  {
    id: 'ashg-2026-poster-kyle',
    year: 2026,
    image: '/images/gallery/ashg-2026-poster-kyle.jpg',
    imageAlt:
      'Kyle White beside his ASHG 2026 poster, “Using Integrated Epigenomic Profiling of Gastroesophageal Adenocarcinomas to Reveal Novel Therapeutic Avenues”',
    caption: 'Bailey Lab posters at ASHG 2026',
    imageRatio: 'photo',
  },
  {
    id: 'ashg-2026-poster-gastric',
    year: 2026,
    image: '/images/gallery/ashg-2026-poster-gastric.jpg',
    imageAlt:
      'Bailey Lab ASHG 2026 late-breaking poster, “Clonal Evolution from Primary to Metastatic Gastric Cancer Revealed by High-Depth Exome Sequencing”',
    caption: 'Bailey Lab posters at ASHG 2026',
    imageRatio: 'photo',
  },
   {
     id: 'photo-1',
     year: 2026,
     image: '/images/news/aki-histrader.jpg',
     imageAlt: 'Aki Kirbizakis celebrating the acceptance of the Histrader paper',
     caption: 'Aki\'s Histrader paper got accepted!',
     imageRatio: 'photo',
   },

  {
     id: 'photo-2',
     year: 2026,
     image: '/images/news/kyle-plate.jpg',
     imageAlt: '30 plates too many...',
     caption: '30 plates too many...',
     imageRatio: 'photo',
     imagePosition: 'center top',
   },
];

/** Newest year first; same-year photos keep their array order. */
export function gallerySorted(): GalleryItem[] {
  return [...gallery].sort((a, b) => b.year - a.year);
}

/** Groups photos under their year, newest year first. */
export function galleryByYear(): GalleryYearGroup[] {
  const groups = new Map<number, GalleryItem[]>();

  for (const item of gallerySorted()) {
    const items = groups.get(item.year);

    if (items) {
      items.push(item);
    } else {
      groups.set(item.year, [item]);
    }
  }

  return Array.from(groups, ([year, items]) => ({
    year,
    items,
  }));
}

/** First three photos in gallery order, for the homepage. */
export const latestGallery: GalleryItem[] =
  gallerySorted().slice(0, 3);
