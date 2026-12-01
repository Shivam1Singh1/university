import { useState } from 'react';
import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/Hero/Hero';
import Title from './Components/Title/Title';
import Programs from './Components/Programs/Programs';
import About from './Components/About/About';
import Campus from './Components/Campus/Campus';
import Testimonials from './Components/Testimonials/Testimonials';
import Contact from './Components/Contact/Contact';
import Footer from './Components/Footer/Footer';
import Video from './Components/Video/Video';
import { SECTION_TITLES } from './data/site';

function App() {
    // Lifted here because `About` opens the overlay and `Video` renders it.
    const [playState, setPlayState] = useState(false);

    return (
        <>
            <a className="skip-link" href="#main-content">
                Skip to main content
            </a>
            <Navbar />
            <Hero />
            <div className="container">
                <main id="main-content" tabIndex="-1">
                    <Title {...SECTION_TITLES.programs} />
                    <Programs />
                    <About setPlayState={setPlayState} />
                    <Title {...SECTION_TITLES.campus} />
                    <Campus />
                    <Title {...SECTION_TITLES.testimonials} />
                    <Testimonials />
                    <Title {...SECTION_TITLES.contact} />
                    <Contact />
                </main>
                <Footer />
            </div>
            <Video playState={playState} setPlayState={setPlayState} />
        </>
    );
}

export default App;
