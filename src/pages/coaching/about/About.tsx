import React from 'react';
import { Link } from 'react-router-dom';
import { PathName } from '../../../components/shared/NavigationModel';
import { PORTRAIT_PHOTO, STORY_PHOTOS } from '../coachingContent';
import CoachingLayout from '../shared/CoachingLayout';

import './About.css';

const PRINCIPLES = [
    {
        title: 'We look at the whole picture',
        text: "Running is the fun part. Strength, recovery and fueling are what keep you doing it, and I'll explain how it all fits together.",
    },
    {
        title: "We're in this together",
        text: 'Ask questions, push back, or share ideas. Or lean on me to handle the details.',
    },
    {
        title: 'We train for the long run',
        text: 'Your next race matters, and so does still loving this sport years from now.',
    },
];

const BACKGROUND_STORY = (
    <>
        <p className="coaching-text about-lead">
            I started with half marathons in San Francisco and strength coaching
            at <a href="https://www.3rdstreetboxing.com">3rd Street Boxing Gym</a>, where I kept teaching online
            through the pandemic.
        </p>
        <p className="coaching-text about-lead">
            In 2021, I got serious about running. Now I race with
            the <a href="https://www.instagram.com/impalaracing">Impala Racing Team</a>, from 5K to marathon,
            including Berlin and Boston twice.
        </p>
    </>
);

const PERSONAL_STORY = (
    <>
        <p className="coaching-text">
            My own training is a balance of running and strength, and how well I'm recovering matters just as much.
        </p>
        <p className="coaching-text">
            I also know what it's like to do that as a woman. I've worked through underfueling and body image
            struggles of my own, and that shaped how I coach.
        </p>
        <p className="coaching-text">
            Then in 2025, work got really hard. My running numbers looked fine, but I was tired all the time, and
            hitting those same numbers took more effort. I had to take a step back and work out what it means to
            feel fulfilled.
        </p>
        <p className="coaching-text">
            I stopped seeing my life as work and not work, or running and not running. There's space for everything
            in between: family, friends, hobbies, and taking care of myself. I want that for the people I coach, too.
        </p>
    </>
);

const About: React.FC = () => {
    const storyPhotos = STORY_PHOTOS.filter(({ photo }) => photo !== null);

    return (
        <CoachingLayout title="About Jamie Yu | Run coaching">
            <section className="about-hero">
                {PORTRAIT_PHOTO && <img className="about-portrait" src={PORTRAIT_PHOTO.src} alt={PORTRAIT_PHOTO.alt} />}
                <h1>Hi, I'm Jamie.</h1>
                <p className="coaching-text">I help runners stay in the sport they love.</p>
            </section>

            <section className="coaching-wrap coaching-section coaching-split">
                <h2>How I got here</h2>
                {storyPhotos.length === 0 ? (
                    <div className="coaching-split-content about-story">
                        {BACKGROUND_STORY}
                        {PERSONAL_STORY}
                    </div>
                ) : (
                    <>
                        <div className="coaching-split-content about-story">{BACKGROUND_STORY}</div>
                        <div className="about-photos">
                            {storyPhotos.map(({ photo, caption }) => (
                                <figure key={caption}>
                                    <img className="coaching-photo" src={photo?.src} alt={photo?.alt} />
                                    <figcaption>{caption}</figcaption>
                                </figure>
                            ))}
                        </div>
                        <div className="coaching-split-spacer" aria-hidden="true" />
                        <div className="coaching-split-content about-story">{PERSONAL_STORY}</div>
                    </>
                )}
            </section>

            <section className="about-principles">
                <div className="coaching-wrap coaching-section">
                    <h2>What it's like to work with me</h2>
                    <div className="coaching-columns">
                        {PRINCIPLES.map(({ title, text }) => (
                            <div key={title}>
                                <h3>{title}</h3>
                                <p className="coaching-text">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="coaching-wrap coaching-section coaching-split">
                <h2>Training and background</h2>
                <dl className="coaching-split-content about-background">
                    <div>
                        <dt>Certification</dt>
                        <dd>UESCA Certified Running Coach</dd>
                    </div>
                    <div>
                        <dt>Coaching</dt>
                        <dd>
                            <strong>8+ years of coaching experience,</strong> including 1:1, small and large group training.
                            Strength coach for 3 years at 3rd Street Boxing Gym.
                        </dd>
                    </div>
                    <div>
                        <dt>Client results</dt>
                        <dd>Personal records in the 5K, half marathon and marathon</dd>
                    </div>
                    <div>
                        <dt>Team</dt>
                        <dd>Impala Racing Team, San Francisco</dd>
                    </div>
                    <div>
                        <dt>Racing</dt>
                        <dd>
                            <ul>
                                <li><strong>6x Boston qualifier (3:00:44 marathon PB)</strong></li>
                                <li>7x marathoner</li>
                                <li>7x half-marathoner</li>
                                <li>Global racing experience (Boston, Berlin, CIM, San Francisco)</li>
                            </ul>
                        </dd>
                    </div>
                </dl>
            </section>

            <section className="about-book">
                <div className="coaching-wrap about-book-row">
                    <h2>Tell me what you're training for</h2>
                    <Link to={`${PathName.PATH_NAME_COACHING}#book`} className="coaching-button coaching-button-plum">
                        Book a 30-minute call
                    </Link>
                </div>
            </section>
        </CoachingLayout>
    );
};

export default About;
