import { PlanType, toPlanType } from '../plans/PlanModel';

export interface ApiTestimonial {
    id: string;
    plan_type: string;
    star_rating: number;
    review_text: string;
    client_name: string;
}

export interface Testimonial {
    id: string;
    planType: PlanType;
    starRating: number;
    reviewText: string;
    clientName: string;
}

export const parseTestimonials = (rawTestimonials: ApiTestimonial[]): Testimonial[] => {
    return rawTestimonials.map(t => ({
        id: t.id,
        planType: toPlanType(t.plan_type),
        starRating: t.star_rating,
        reviewText: t.review_text,
        clientName: t.client_name,
    }));
};
