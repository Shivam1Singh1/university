import { useCallback, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import './Video.css';
import { VIDEO_SOURCE } from '../../data/media';

const FOCUSABLE = 'button, video, [href], [tabindex]:not([tabindex="-1"])';

const Video = ({ playState, setPlayState }) => {
    const overlay = useRef(null);
    const videoElement = useRef(null);
    const closeButton = useRef(null);
    // Remembers what had focus before opening, so it can be handed back on close.
    const previouslyFocused = useRef(null);

    const close = useCallback(() => setPlayState(false), [setPlayState]);

    // Driven from `playState` so the clip never plays hidden and always restarts on open.
    useEffect(() => {
        const video = videoElement.current;
        if (!video) return;

        if (playState) {
            video.currentTime = 0;
            // Autoplay can be rejected by the browser; the controls remain available.
            video.play().catch(() => {});
        } else {
            video.pause();
            video.currentTime = 0;
        }
    }, [playState]);

    // Move focus into the dialog on open and restore it on close.
    useEffect(() => {
        if (playState) {
            previouslyFocused.current = document.activeElement;
            closeButton.current?.focus();
            return undefined;
        }

        const target = previouslyFocused.current;
        previouslyFocused.current = null;
        if (target instanceof HTMLElement) target.focus();
        return undefined;
    }, [playState]);

    // Escape closes; Tab is trapped so focus cannot wander behind the overlay.
    useEffect(() => {
        if (!playState) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                close();
                return;
            }
            if (event.key !== 'Tab') return;

            const focusable = Array.from(overlay.current?.querySelectorAll(FOCUSABLE) ?? []);
            if (focusable.length === 0) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            const active = document.activeElement;

            if (event.shiftKey && (active === first || !overlay.current.contains(active))) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && active === last) {
                event.preventDefault();
                first.focus();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [playState, close]);

    const closeOnBackdropClick = (event) => {
        if (event.target === overlay.current) close();
    };

    // The <video> below sets preload="none" to keep the clip off the first load.
    return (
        <div
            className={`video-player ${playState ? '' : 'hide'}`}
            ref={overlay}
            onClick={closeOnBackdropClick}
            role="dialog"
            aria-modal="true"
            aria-label="Campus tour video"
            aria-hidden={!playState}
        >
            <button
                type="button"
                className="video-close"
                ref={closeButton}
                onClick={close}
                aria-label="Close video"
            >
                &times;
            </button>
            <video ref={videoElement} src={VIDEO_SOURCE} muted controls preload="none" />
        </div>
    );
};

Video.propTypes = {
    playState: PropTypes.bool.isRequired,
    setPlayState: PropTypes.func.isRequired,
};

export default Video;
