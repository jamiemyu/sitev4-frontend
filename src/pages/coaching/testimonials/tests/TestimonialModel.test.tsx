import { ApiTestimonial, parseTestimonials } from '../TestimonialModel';
import { PlanType } from '../../plans/PlanModel';

describe('parseTestimonials', () => {
    test('converts testimonials', () => {
        const apiTestimonials: ApiTestimonial[] = [
            {
                id: '1',
                plan_type: 'PLAN_PERSONALIZED_COACHING',
                star_rating: 5,
                review_text: 'Great coaching experience.',
                client_name: 'Josh W.',
            },
            {
                id: '2',
                plan_type: 'PLAN_TWELVE_WEEK_MARATHON',
                star_rating: 4,
                review_text: 'Really helped me prepare for race day.',
                client_name: 'Aaron C.',
            },
        ];
        expect(parseTestimonials(apiTestimonials)).toStrictEqual([
            {
                id: '1',
                planType: PlanType.PLAN_TYPE_PERSONALIZED_COACHING,
                starRating: 5,
                reviewText: 'Great coaching experience.',
                clientName: 'Josh W.',
            },
            {
                id: '2',
                planType: PlanType.PLAN_TYPE_TWELVE_WEEK_MARATHON,
                starRating: 4,
                reviewText: 'Really helped me prepare for race day.',
                clientName: 'Aaron C.',
            },
        ]);
    });

    test('returns empty array for empty input', () => {
        expect(parseTestimonials([])).toStrictEqual([]);
    });

    test('falls back to PLAN_TYPE_UNSPECIFIED for unknown plan type', () => {
        const apiTestimonials: ApiTestimonial[] = [
            {
                id: '1',
                plan_type: 'PLAN_UNKNOWN',
                star_rating: 5,
                review_text: 'Some review.',
                client_name: 'Jane D.',
            },
        ];
        expect(parseTestimonials(apiTestimonials)[0].planType).toBe(PlanType.PLAN_TYPE_UNSPECIFIED);
    });

    test('preserves star rating as a number', () => {
        const apiTestimonials: ApiTestimonial[] = [
            {
                id: '1',
                plan_type: 'PLAN_PERSONALIZED_COACHING',
                star_rating: 3,
                review_text: 'Decent.',
                client_name: 'Jane D.',
            },
        ];
        expect(parseTestimonials(apiTestimonials)[0].starRating).toBe(3);
    });
});
