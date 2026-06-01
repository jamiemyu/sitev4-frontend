import React from 'react';
import { Award, Route, TrendingUp } from 'lucide-react';
import { useTestimonialData } from '../testimonials/hooks/useTestimonialData';
import { Testimonial } from '../testimonials/TestimonialModel';

import '../testimonials/Testimonials.css';
import './About.css';

const getInitials = (name: string): string =>
    name.split(' ').map(part => part[0]).join('');

const renderStars = (rating: number): string =>
    '★'.repeat(rating) + '☆'.repeat(5 - rating);

const renderTestimonial = (testimonial: Testimonial) => (
    <div key={testimonial.id} className="testimonial-card">
        <div>
            <p className="testimonial-stars">{renderStars(testimonial.starRating)}</p>
            <p className="testimonial-quote">"{testimonial.reviewText}"</p>
        </div>
        <div className="testimonial-author">
            <div className="testimonial-avatar">{getInitials(testimonial.clientName)}</div>
            <div>
                <p className="testimonial-name">{testimonial.clientName}</p>
                <span className="testimonial-plan-badge">{testimonial.planType}</span>
            </div>
        </div>
    </div>
);

const About: React.FC = () => {
    const { testimonials } = useTestimonialData();

    return (
        <div className="about-page">

            {/* Hero */}
            <div className="about-section about-hero">
                <h1 className="about-hero-headline">Train with purpose.</h1>
                <p className="about-hero-description">
                    Welcome! I'm a run coach (in training) and I work with runners who want structured,
                    data-informed plans to reach their goals, whether that's PR'ing in a race or building
                    the body up to mileage and regular training.
                </p>
            </div>

            {/* Who I work with */}
            <div className="about-section">
                <p className="about-section-label">Who I work with</p>
                <div className="about-focus-grid">
                    <div className="about-focus-card">
                        <div className="about-focus-bubble about-focus-bubble--orange">
                            <Route className="about-focus-icon text-burnt-orange" />
                        </div>
                        <div>
                            <p className="about-focus-card-title">First-time racers</p>
                            <p className="about-focus-card-body">
                                Runners training for their first 5K, half marathon, or marathon.
                                I'll build a structured plan that keeps you healthy and progressing.
                            </p>
                        </div>
                    </div>
                    <div className="about-focus-card">
                        <div className="about-focus-bubble about-focus-bubble--teal">
                            <TrendingUp className="about-focus-icon text-blue" />
                        </div>
                        <div>
                            <p className="about-focus-card-title">Performance-focused athletes</p>
                            <p className="about-focus-card-body">
                                Runners who want to train smarter — using performance markers and
                                physiological principles to break through plateaus.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Credentials */}
            <div className="about-section">
                <p className="about-section-label">Credentials</p>
                <div className="about-credentials-list">
                    <div className="about-credential-item">
                        <Award className="about-credential-icon text-burnt-orange" />
                        <div>
                            <p className="about-credential-title">UESCA Run Coaching Certification</p>
                            <p className="about-credential-subtitle">In progress</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Testimonials preview */}
            {testimonials.length > 0 && (
                <div className="about-section">
                    <p className="about-section-label">What athletes say</p>
                    <div className="about-testimonials-grid">
                        {testimonials.map(renderTestimonial)}
                    </div>
                </div>
            )}

        </div>
    );
};

export default About;
