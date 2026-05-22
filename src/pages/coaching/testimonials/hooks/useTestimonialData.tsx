import { useMemo } from 'react';
import { parseTestimonials, Testimonial, ApiTestimonial } from '../TestimonialModel';
// TODO: Replace with real testimonial data before pushing to production.
// Current data in testimonials.json is placeholder content only.
import rawTestimonialData from '../../../../assets/data/testimonials.json';

interface UseTestimonialDataReturn {
    testimonials: Testimonial[];
}

export const useTestimonialData = (): UseTestimonialDataReturn => {
    const testimonials = useMemo(() => parseTestimonials(rawTestimonialData as ApiTestimonial[]), []);

    return { testimonials };
};
