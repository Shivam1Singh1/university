import { useState } from 'react';
import './Testimonials.css';
import nextIcon from '../../assets/next-icon.png';
import backIcon from '../../assets/back-icon.png';
import { TESTIMONIALS } from '../../data/testimonials';

const LAST_INDEX = TESTIMONIALS.length - 1;

const Testimonials = () => {
    // Held in state (not a plain `let`) so the slide position survives re-renders.
    const [slide, setSlide] = useState(0);

    const slideForward = () => setSlide((current) => Math.min(current + 1, LAST_INDEX));
    const slideBackward = () => setSlide((current) => Math.max(current - 1, 0));

    return (
        <section
            className="testimonials"
            id="testimonials"
            aria-roledescription="carousel"
            aria-label="Student testimonials"
        >
            <button
                type="button"
                className="back-btn"
                onClick={slideBackward}
                disabled={slide === 0}
                aria-label="Previous testimonial"
            >
                <img src={backIcon} alt="" width="50" height="50" />
            </button>
            <button
                type="button"
                className="next-btn"
                onClick={slideForward}
                disabled={slide === LAST_INDEX}
                aria-label="Next testimonial"
            >
                <img src={nextIcon} alt="" width="50" height="50" />
            </button>

            <div className="slider" aria-live="polite" aria-atomic="false">
                <ul style={{ transform: `translateX(-${slide * 100}%)` }}>
                    {TESTIMONIALS.map(({ name, location, avatar, quote }, index) => (
                        <li
                            key={name}
                            role="group"
                            aria-roledescription="slide"
                            aria-label={`${index + 1} of ${TESTIMONIALS.length}`}
                            aria-hidden={index !== slide}
                        >
                            <figure className="slide">
                                <figcaption className="user-info">
                                    <img
                                        src={avatar}
                                        alt=""
                                        width="200"
                                        height="200"
                                        loading="lazy"
                                    />
                                    <div>
                                        <h3>{name}</h3>
                                        <span>{location}</span>
                                    </div>
                                </figcaption>
                                <blockquote>
                                    <p>{quote}</p>
                                </blockquote>
                            </figure>
                        </li>
                    ))}
                </ul>
            </div>

            <p className="sr-only" role="status">
                Testimonial {slide + 1} of {TESTIMONIALS.length}: {TESTIMONIALS[slide].name}
            </p>
        </section>
    );
};

export default Testimonials;
