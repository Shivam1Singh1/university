import { Link } from 'react-scroll';
import './Campus.css';
import { GALLERY, GALLERY_DIMENSIONS, GALLERY_SIZES } from '../../data/gallery';
import whiteArrow from '../../assets/white-arrow.png';

const Campus = () => {
    // "See More" points at the enquiry form because no dedicated gallery page exists yet.
    return (
        <section className="campus" id="campus">
            <div className="gallery">
                {GALLERY.map(({ id, image, srcSet, alt }) => (
                    <img
                        key={id}
                        src={image}
                        srcSet={srcSet}
                        sizes={GALLERY_SIZES}
                        width={GALLERY_DIMENSIONS.width}
                        height={GALLERY_DIMENSIONS.height}
                        alt={alt}
                        loading="lazy"
                        decoding="async"
                    />
                ))}
            </div>
            <Link to="contact" href="#contact" smooth offset={-260} duration={500} className="botn">
                See More <img src={whiteArrow} alt="" width="20" height="20" />
            </Link>
        </section>
    );
};

export default Campus;
