// Links and content that is still on its way. Anything set to null is left off the site until it's filled in.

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
}

export const RUNNING_PHOTO: Photo | null = null;
export const PORTRAIT_PHOTO: Photo | null = null;

export const STORY_PHOTOS: { photo: Photo | null; caption: string }[] = [
    { photo: null, caption: 'My first half marathons, San Francisco' },
    { photo: null, caption: 'Teaching online during the pandemic' },
    { photo: null, caption: 'Racing with the Impalas' },
];

// Shown between the "I run competitively" and "Before you book" sections.
export const CLIENT_QUOTE: Quote | null = {
    text: "It's so much more than just a training plan. Jamie helped with strength training, drills, nutrition, gear, "
        + 'race mindset, all in an approachable way.',
    name: 'Dale E.',
    detail: 'Napa Half Marathon 1:28:21, CIM\u00a03:18:38',
};

// Shown under "Do I need to be fast, or experienced?"
export const EXPERIENCE_QUOTE = {
    text: "Anyone can work with Jamie! From looking for your first 5K to qualifying for Boston, she's been there and can "
        + 'adapt as needed.',
    name: 'Dale E.',
};
