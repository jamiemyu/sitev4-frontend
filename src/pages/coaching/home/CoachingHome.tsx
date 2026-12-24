import React from 'react';
import { InlineWidget } from 'react-calendly';
import { Link } from 'react-router-dom';
import { PathName } from '../../../components/shared/NavigationModel';
import { CALENDLY_URL, CLIENT_QUOTE, EMAIL, EXPERIENCE_QUOTE, RUNNING_PHOTO } from '../coachingContent';
import CoachingLayout from '../shared/CoachingLayout';
import CareerHill from './CareerHill';

import './CoachingHome.css';

const BOOK = `${PathName.PATH_NAME_COACHING}#book`;
const PLANS = `${PathName.PATH_NAME_COACHING}#plans`;

const STEPS = [
    {
        title: 'Start with your life',
        text: 'We talk about your goals, your running so far, and what the rest of your week looks like.',
    },
    {
        title: 'Build your foundation',
        text: 'We find the areas to work on, like strength, recovery and fueling, so your body can support the mileage.',
    },
    {
        title: 'Add the right running program',
        text: 'I write your training week by week, and we check in and adjust as you go.',
    },
];

const QUESTIONS: { question: string; answer: string; quote?: { text: string; name: string } }[] = [
    {
        question: 'Do I need to be fast, or experienced?',
        answer: "No. First-time marathoners are welcome, and I'll build your training around where you are now.",
        quote: EXPERIENCE_QUOTE,
    },
    {
        question: 'Am I locked in?',
        answer: 'No. Coaching and strength both run month to month. Cancel any time before your next billing date, '
            + "and you'll keep your coaching through the month you've paid for.",
    },
    {
        question: 'Where will I see my training?',
        answer: 'In TrainingPeaks, on your phone or computer. You can connect a Garmin and many other watches, '
            + 'so your runs show up next to your plan.',
    },
];

const CoachingHome: React.FC = () => (
    <CoachingLayout title="Jamie Yu | Run coaching">
        <div className="home-hero">
            <section className="coaching-wrap home-hero-text">
                <h1>Coaching for your whole running career.</h1>
                <div className="home-hero-row">
                    <p className="coaching-text">
                        I'm Jamie, a UESCA-certified run coach. I work 1:1 with you to build a foundation that supports
                        the goals you have now and the ones that come later.
                    </p>
                    <div className="home-hero-buttons">
                        <Link to={BOOK} className="coaching-button coaching-button-primary">Book a 30-minute call</Link>
                        <Link to={PLANS} className="coaching-button coaching-button-outline">See plans and prices</Link>
                    </div>
                </div>
                <p className="home-hill-caption">
                    A running career lasts years, with peaks and valleys. We train for all of it.
                </p>
            </section>
            <CareerHill />
        </div>

        <section id="how" className="coaching-wrap coaching-section">
            <h2>How we'll work together</h2>
            <ol className="coaching-columns">
                {STEPS.map(({ title, text }) => (
                    <li key={title}>
                        <h3>{title}</h3>
                        <p className="coaching-text">{text}</p>
                    </li>
                ))}
            </ol>
        </section>

        <section id="plans" className="home-plans">
            <div className="coaching-wrap coaching-section">
                <h2>Plans and prices</h2>
                <div className="home-plan-list">
                    <article className="home-plan home-plan-main">
                        <div>
                            <h3>Personalized coaching</h3>
                            <p className="coaching-text">One-on-one coaching for your goals, written for you every week.</p>
                        </div>
                        <p className="home-price">$175<span> a month</span></p>
                        <ul>
                            <li>Consultation to get to know you as a runner</li>
                            <li>Weekly running program for short- and long-term goals</li>
                            <li>Strength training included</li>
                            <li>Support with recovery and fueling</li>
                            <li>Regular check-ins by email or video call</li>
                            <li>Month to month</li>
                        </ul>
                        <Link to={BOOK} className="coaching-button coaching-button-plum">Book a call to start</Link>
                    </article>
                    <article className="home-plan">
                        <div>
                            <h3>Strength for runners</h3>
                            <p className="coaching-text">Already have a running plan? Add the strength training to go with it.</p>
                        </div>
                        <p className="home-price">$100<span> a month</span></p>
                        <ul>
                            <li>Two or three lifts a week</li>
                            <li>Planned around your running week</li>
                            <li>Builds power and stability</li>
                            <li>Month to month</li>
                        </ul>
                        <Link to={BOOK} className="home-plan-link">Ask about strength</Link>
                    </article>
                </div>
            </div>
        </section>

        <section className="coaching-wrap coaching-section home-about">
            {RUNNING_PHOTO && <img className="coaching-photo home-about-photo" src={RUNNING_PHOTO.src} alt={RUNNING_PHOTO.alt} />}
            <div className="home-about-text">
                <h2>I run competitively and work full time, too</h2>
                <p className="coaching-text">
                    I know what it takes to train hard around a demanding career. Some weeks work runs late, sleep slips,
                    or a key workout has to move. I've juggled both in my own training, and I'll help you do it in yours.
                </p>
                <p className="coaching-text">
                    I also know what it's like to do all of that as a woman, and I coach with that in mind.
                </p>
                <p className="coaching-text">
                    You'll always know what a workout is for, and what to do when you can't fit it in.
                </p>
                <Link to={PathName.PATH_NAME_COACHING_ABOUT}>More about me</Link>
            </div>
        </section>

        {CLIENT_QUOTE && (
            <section className="home-quote">
                <figure className="coaching-wrap">
                    {CLIENT_QUOTE.photo && <img src={CLIENT_QUOTE.photo.src} alt={CLIENT_QUOTE.photo.alt} />}
                    <div>
                        <blockquote>“{CLIENT_QUOTE.text}”</blockquote>
                        <figcaption>{CLIENT_QUOTE.name}, {CLIENT_QUOTE.detail}</figcaption>
                    </div>
                </figure>
            </section>
        )}

        <section className={`home-questions ${CLIENT_QUOTE ? '' : 'home-questions-tinted'}`}>
            <div className="coaching-wrap coaching-section coaching-split">
                <h2>Before you book</h2>
                <div className="coaching-split-content">
                    {QUESTIONS.map(({ question, answer, quote }, index) => (
                        <details key={question} open={index === 0}>
                            <summary>{question}</summary>
                            <p className="coaching-text">{answer}</p>
                            {quote && (
                                <figure className="home-question-quote">
                                    <blockquote className="coaching-text">“{quote.text}”</blockquote>
                                    <figcaption>{quote.name}</figcaption>
                                </figure>
                            )}
                        </details>
                    ))}
                </div>
            </div>
        </section>

        <section id="book" className="home-book">
            <div className="coaching-wrap home-book-row">
                <div className="home-book-text">
                    <h2>Tell me what you're training for</h2>
                    <p>
                        Pick a time for a 30-minute call. If you'd rather write,
                        email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                    </p>
                </div>
                <div className="home-book-calendar">
                    <InlineWidget url={CALENDLY_URL} styles={{ height: '700px' }} />
                </div>
            </div>
        </section>
    </CoachingLayout>
);

export default CoachingHome;
