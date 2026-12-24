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

export const CLIENT_QUOTE: Quote | null = null;
