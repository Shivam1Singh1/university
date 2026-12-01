import './Programs.css';
import { PROGRAMS, PROGRAM_SIZES } from '../../data/programs';

const Programs = () => {
    return (
        <section className="programs" id="program">
            {PROGRAMS.map(({ name, image, srcSet, icon, width, height }) => (
                <div className="program" key={name}>
                    <img
                        src={image}
                        srcSet={srcSet}
                        sizes={PROGRAM_SIZES}
                        width={width}
                        height={height}
                        alt={`${name} program`}
                        loading="lazy"
                        decoding="async"
                    />
                    <div className="caption">
                        <img src={icon} alt="" width="60" height="60" />
                        <p>{name}</p>
                    </div>
                </div>
            ))}
        </section>
    );
};

export default Programs;
