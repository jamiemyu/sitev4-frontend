import { useTestimonialData } from './hooks/useTestimonialData';
import { Testimonial } from './TestimonialModel';

import './Testimonials.css';

const getInitials = (name: string): string => {
    return name
        .split(' ')
        .map(part => part[0])
        .join('');
};

const renderStars = (rating: number): string => '★'.repeat(rating) + '☆'.repeat(5 - rating);

// TODO: Remove this comment and the route from App.tsx once real testimonial
// data is in place and the page is ready for production.
const Testimonials: React.FC = () => {
    const { testimonials } = useTestimonialData();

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

    return (
        <div className="testimonials-page">
            <div className="testimonials-grid">
                {testimonials.map(renderTestimonial)}
            </div>
        </div>
    );
};

export default Testimonials;
