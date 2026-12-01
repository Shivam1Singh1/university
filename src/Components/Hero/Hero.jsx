import { Link } from 'react-scroll';
import './Hero.css';
import darkArrow from '../../assets/dark-arrow.png';
import { SITE } from '../../data/site';

// Served from public/ with stable names so index.html can preload them by URL.
const HERO_SRC = '/hero.webp';
const HERO_SRCSET = '/hero-768w.webp 768w, /hero-1280w.webp 1280w, /hero.webp 1920w';

const Hero = () => {
    return (
        <section className="hero" id="hero">
            <img
                className="hero-bg"
                src={HERO_SRC}
                srcSet={HERO_SRCSET}
                sizes="100vw"
                width="1920"
                height="1080"
                alt=""
                // eslint-disable-next-line react/no-unknown-property -- React 18 needs lowercase
                fetchpriority="high"
                decoding="async"
            />
            <div className="hero-text">
                <h1>{SITE.tagline}</h1>
                <p>
                    Unlock your potential with our top-tier college education, where innovation
                    meets opportunity. Join us to shape your future with unparalleled academic
                    excellence and vibrant campus life.
                </p>
                <Link
                    to="program"
                    href="#program"
                    smooth
                    offset={-260}
                    duration={500}
                    className="btn"
                >
                    Explore more <img src={darkArrow} alt="" width="20" height="20" />
                </Link>
            </div>
        </section>
    );
};

export default Hero;
