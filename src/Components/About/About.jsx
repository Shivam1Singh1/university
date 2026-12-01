import PropTypes from 'prop-types';
import './About.css';
import aboutImg from '../../assets/about.webp';
import about800 from '../../assets/about-800w.webp';
import about500 from '../../assets/about-500w.webp';
import playIcon from '../../assets/play-icon.png';

const ABOUT_SRCSET = `${about500} 500w, ${about800} 800w, ${aboutImg} 1194w`;
const ABOUT_SIZES = '(max-width: 650px) 90vw, 40vw';

const About = ({ setPlayState }) => {
    return (
        <section className="about" id="about">
            <div className="about-left">
                <img
                    src={aboutImg}
                    srcSet={ABOUT_SRCSET}
                    sizes={ABOUT_SIZES}
                    width="1194"
                    height="1144"
                    alt="Students on campus"
                    className="about-img"
                    loading="lazy"
                    decoding="async"
                />
                <button
                    type="button"
                    className="play-icon"
                    onClick={() => setPlayState(true)}
                    aria-label="Play the campus tour video"
                >
                    <img src={playIcon} alt="" width="60" height="60" />
                </button>
            </div>
            <div className="about-right">
                <h3>ABOUT UNIVERSITY</h3>
                <h2>Nurturing Tomorrow&apos;s Leaders Today</h2>
                <p>
                    A future-focused college empowers students to dream big and achieve greatness.
                    With innovative programs and inspiring faculty, it nurtures the potential within
                    each student to become a leader in their field.
                </p>
                <p>
                    Embracing change and driving progress, the college motivates students to tackle
                    global challenges with creativity and resilience. It instills a belief that they
                    can shape a better, more sustainable future for all.
                </p>
                <p>
                    Through a vibrant community and endless opportunities, the college encourages
                    students to pursue their passions and make meaningful contributions. Graduates
                    leave confident, capable, and ready to make their mark on the world.
                </p>
            </div>
        </section>
    );
};

About.propTypes = {
    // Opens the full-screen video overlay owned by `App`.
    setPlayState: PropTypes.func.isRequired,
};

export default About;
