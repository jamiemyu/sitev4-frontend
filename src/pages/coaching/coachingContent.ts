// Links and content that is still on its way. Anything set to null is left off the site until it's filled in.

import dale from '../../assets/coaching/dale.jpg';
import jamie3rdStreet from '../../assets/coaching/jamie-3rd-street.jpg';
import jamiePortrait from '../../assets/coaching/jamie-portrait.jpg';
import jamieRoad from '../../assets/coaching/jamie-road.jpg';
import jamieSantaRosa from '../../assets/coaching/jamie-santa-rosa.jpg';
import jamieTeaching from '../../assets/coaching/jamie-teaching.jpg';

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

// Beside the short introduction on the home page.
export const INTRO_PHOTO: Photo | null = {
    src: jamie3rdStreet,
    alt: 'Jamie smiling with her arms crossed in a 3rd Street Boxing Gym shirt',
};
export const PORTRAIT_PHOTO: Photo | null = {
    src: jamiePortrait,
    alt: 'Jamie laughing during a trail race',
};

export const STORY_PHOTOS: { photo: Photo | null; caption: string }[] = [
    {
        photo: { src: jamieTeaching, alt: 'Jamie wearing a headset mic and holding a kettlebell while teaching a class' },
        caption: 'Teaching at 3rd Street Boxing Gym',
    },
    {
        photo: { src: jamieRoad, alt: 'Jamie running on a road beside the water in an Impala Racing Team top' },
        caption: 'Running in my Impala kit',
    },
    {
        photo: { src: jamieSantaRosa, alt: 'Jamie running past spectators at the Santa Rosa Half Marathon' },
        caption: 'Santa Rosa Half Marathon, 2024',
    },
];

// Shown between the introduction and "Before you book" sections.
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
