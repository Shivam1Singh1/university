import { useState } from 'react';
import './Contact.css';
import msgIcon from '../../assets/msg-icon.png';
import mailIcon from '../../assets/mail-icon.png';
import phoneIcon from '../../assets/phone-icon.png';
import locationIcon from '../../assets/location-icon.png';
import whiteArrow from '../../assets/white-arrow.png';
import { CONTACT } from '../../data/site';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

// Read at call time rather than module scope so the value is not frozen at import.
const getAccessKey = () => import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

const Contact = () => {
    const [status, setStatus] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const onSubmit = async (event) => {
        event.preventDefault();
        const form = event.target;

        const accessKey = getAccessKey();

        if (!accessKey) {
            setStatus('The contact form is not configured. Please set VITE_WEB3FORMS_ACCESS_KEY.');
            return;
        }

        setSubmitting(true);
        setStatus('Sending...');

        const formData = new FormData(form);
        formData.append('access_key', accessKey);

        try {
            const response = await fetch(WEB3FORMS_ENDPOINT, { method: 'POST', body: formData });
            const data = await response.json();

            if (response.ok && data.success) {
                setStatus('Form submitted successfully. We will be in touch shortly.');
                form.reset();
            } else {
                setStatus(data.message || 'Something went wrong. Please try again.');
            }
        } catch {
            // Without this the UI would stay stuck on "Sending..." after a network failure.
            setStatus('We could not reach the server. Please check your connection and try again.');
        } finally {
            setSubmitting(false);
        }
    };

    // The hidden "botcheck" field is a honeypot; Web3Forms drops submissions that fill it.
    return (
        <section className="contact" id="contact">
            <div className="contact-col">
                <h3>
                    Send us a message
                    <img src={msgIcon} alt="" />
                </h3>
                <p>
                    Thank you for your support! Your feedback is crucial for our college&apos;s
                    growth. Take a moment to share your thoughts; together, we can enhance our
                    services, ensuring your satisfaction. Your input is valued, and we eagerly await
                    hearing from you soon!
                </p>
                <ul>
                    <li>
                        <img src={mailIcon} alt="" />
                        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                    </li>
                    <li>
                        <img src={phoneIcon} alt="" />
                        <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
                    </li>
                    <li>
                        <img src={locationIcon} alt="" />
                        <address>
                            {CONTACT.street}
                            <br />
                            {CONTACT.region}
                        </address>
                    </li>
                </ul>
            </div>
            <div className="contact-col">
                <form onSubmit={onSubmit}>
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                        id="contact-name"
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        autoComplete="name"
                        required
                    />

                    <label htmlFor="contact-email">Your Email</label>
                    <input
                        id="contact-email"
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="contact-phone">Phone Number</label>
                    <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        placeholder="Enter your mobile number"
                        autoComplete="tel"
                        required
                    />

                    <label htmlFor="contact-message">Your Message</label>
                    <textarea
                        id="contact-message"
                        name="message"
                        rows="6"
                        placeholder="Enter your message"
                        required
                    />

                    <input type="checkbox" name="botcheck" className="hidden" tabIndex="-1" />

                    <button type="submit" className="btn dark-btn" disabled={submitting}>
                        {submitting ? 'Sending...' : 'Submit now'}
                        <img src={whiteArrow} alt="" />
                    </button>
                </form>
                <span role="status" aria-live="polite">
                    {status}
                </span>
            </div>
        </section>
    );
};

export default Contact;
