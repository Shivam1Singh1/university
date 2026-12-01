import localVideo from '../assets/video.mp4';

// Set VITE_VIDEO_URL to serve the ~14 MB clip from a CDN; the bundled file is the default.
export const VIDEO_SOURCE = import.meta.env.VITE_VIDEO_URL || localVideo;
