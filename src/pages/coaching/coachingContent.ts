// Links and content that is still on its way. Anything set to null is left off the site until it's filled in.

import dale from '../../assets/coaching/dale.jpg';
import jamieBay from '../../assets/coaching/jamie-bay.jpg';
import jamieCim from '../../assets/coaching/jamie-cim.jpg';
import jamiePortrait from '../../assets/coaching/jamie-portrait.jpg';
import jamieSantaRosa from '../../assets/coaching/jamie-santa-rosa.jpg';
import jamieTrack from '../../assets/coaching/jamie-track.jpg';

export const CALENDLY_URL = 'https://calendly.com/jamieminyu/30min';
export const EMAIL = 'jamieminyu@gmail.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/jamieyufitness';

export interface Photo {
    // Import the image from src/assets and use it here.
    src: string;
    alt: string;
}

export interface Quote {
    text: string;
    name: string;
    // The client's race or goal.
    detail: string;
    photo?: Photo;
}

export const RUNNING_PHOTO: Photo | null = {
    src: jamieCim,
    alt: 'Jamie smiling as she runs past the crowd at the California International Marathon',
};
export const PORTRAIT_PHOTO: Photo | null = {
    src: jamiePortrait,
    alt: 'Jamie laughing during a trail race',
};

export const STORY_PHOTOS: { photo: Photo | null; caption: string }[] = [
    {
        photo: { src: jamieSantaRosa, alt: 'Jamie running past spectators at the Santa Rosa Half Marathon' },
        caption: 'Santa Rosa Half Marathon, 2024',
    },
    {
        photo: { src: jamieTrack, alt: 'Jamie racing on a track in an Impala Racing Team top' },
        caption: 'Racing on the track with the Impalas',
    },
    {
        photo: { src: jamieBay, alt: 'Jamie running on a path beside the water in an Impala Racing Team top' },
        caption: 'Running by the water in my Impala kit',
    },
];

// Shown between the "I run competitively" and "Before you book" sections.
export const CLIENT_QUOTE: Quote | null = {
    text: "It's so much more than just a training plan. Jamie helped with strength training, drills, nutrition, gear, "
        + 'race mindset, all in an approachable way.',
    name: 'Dale E.',
    detail: 'Napa Half Marathon 1:28:21, CIM\u00a03:18:38',
    photo: { src: dale, alt: 'Dale smiling after the Napa Valley half marathon' },
};

// Shown under "Do I need to be fast, or experienced?"
export const EXPERIENCE_QUOTE = {
    text: "Anyone can work with Jamie! From looking for your first 5K to qualifying for Boston, she's been there and can "
        + 'adapt as needed.',
    name: 'Dale E.',
};
