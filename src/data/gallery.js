import gallery1 from '../assets/gallery-1.webp';
import gallery1_400 from '../assets/gallery-1-400w.webp';
import gallery2 from '../assets/gallery-2.webp';
import gallery2_400 from '../assets/gallery-2-400w.webp';
import gallery3 from '../assets/gallery-3.webp';
import gallery3_400 from '../assets/gallery-3-400w.webp';
import gallery4 from '../assets/gallery-4.webp';
import gallery4_400 from '../assets/gallery-4-400w.webp';

// Four across above 800px, two across below it.
export const GALLERY_SIZES = '(max-width: 800px) 45vw, 23vw';

const srcSet = (full, w400) => `${w400} 400w, ${full} 467w`;

export const GALLERY = [
    {
        id: 'graduation',
        image: gallery1,
        srcSet: srcSet(gallery1, gallery1_400),
        alt: 'Students celebrating at graduation',
    },
    {
        id: 'grounds',
        image: gallery2,
        srcSet: srcSet(gallery2, gallery2_400),
        alt: 'Students walking through the campus grounds',
    },
    {
        id: 'lecture',
        image: gallery3,
        srcSet: srcSet(gallery3, gallery3_400),
        alt: 'A lecture in progress',
    },
    {
        id: 'study-group',
        image: gallery4,
        srcSet: srcSet(gallery4, gallery4_400),
        alt: 'Students collaborating in a study group',
    },
];

export const GALLERY_DIMENSIONS = { width: 467, height: 588 };
