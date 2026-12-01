import './Footer.css';
import { SITE } from '../../data/site';

const Footer = () => {
    return (
        <footer className="footer">
            <p>
                &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
            </p>
            <ul>
                <li>Terms of Service</li>
                <li>Privacy Policy</li>
            </ul>
        </footer>
    );
};

export default Footer;
