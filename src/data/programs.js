import program1 from '../assets/program-1.webp';
import program1_800 from '../assets/program-1-800w.webp';
import program1_500 from '../assets/program-1-500w.webp';
import program2 from '../assets/program-2.webp';
import program2_800 from '../assets/program-2-800w.webp';
import program2_500 from '../assets/program-2-500w.webp';
import program3 from '../assets/program-3.webp';
import program3_800 from '../assets/program-3-800w.webp';
import program3_500 from '../assets/program-3-500w.webp';
import programIcon1 from '../assets/program-icon-1.png';
import programIcon2 from '../assets/program-icon-2.png';
import programIcon3 from '../assets/program-icon-3.png';

// Each card is about a third of the container above 650px and full width below it.
export const PROGRAM_SIZES = '(max-width: 650px) 90vw, 30vw';

const srcSet = (full, w800, w500) => `${w500} 500w, ${w800} 800w, ${full} 842w`;

export const PROGRAMS = [
    {
        name: 'Graduation Degree',
        image: program1,
        srcSet: srcSet(program1, program1_800, program1_500),
        icon: programIcon1,
        width: 842,
        height: 846,
    },
    {
        name: 'Master Degree',
        image: program2,
        srcSet: srcSet(program2, program2_800, program2_500),
        icon: programIcon2,
        width: 842,
        height: 846,
    },
    {
        name: 'Post Graduation Degree',
        image: program3,
        srcSet: srcSet(program3, program3_800, program3_500),
        icon: programIcon3,
        width: 842,
        height: 846,
    },
];
