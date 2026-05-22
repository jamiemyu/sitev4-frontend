import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Testimonials from '../Testimonials';
import { PlanType } from '../../plans/PlanModel';
import { Testimonial } from '../TestimonialModel';

let mockTestimonials: Testimonial[] = [];

jest.mock('../hooks/useTestimonialData', () => ({
    useTestimonialData: () => ({
        testimonials: mockTestimonials,
    }),
}));

const defaultTestimonials: Testimonial[] = [
    {
        id: '1',
        planType: PlanType.PLAN_TYPE_PERSONALIZED_COACHING,
        starRating: 5,
        reviewText: 'Amazing coaching experience.',
        clientName: 'Josh W.',
    },
    {
        id: '2',
        planType: PlanType.PLAN_TYPE_TWELVE_WEEK_MARATHON,
        starRating: 4,
        reviewText: 'Helped me train for my first marathon.',
        clientName: 'Aaron C.',
    },
];

beforeEach(() => {
    mockTestimonials = [...defaultTestimonials];
});

describe('Testimonials', () => {
    test('renders a card for each testimonial', () => {
        render(<Testimonials />);
        expect(screen.getByText(/Amazing coaching experience/)).toBeInTheDocument();
        expect(screen.getByText(/Helped me train for my first marathon/)).toBeInTheDocument();
    });

    test('wraps review text in quotes', () => {
        render(<Testimonials />);
        expect(screen.getByText(/"Amazing coaching experience\."/)).toBeInTheDocument();
    });

    test('renders client names', () => {
        render(<Testimonials />);
        expect(screen.getByText('Josh W.')).toBeInTheDocument();
        expect(screen.getByText('Aaron C.')).toBeInTheDocument();
    });

    test('renders initials avatars', () => {
        render(<Testimonials />);
        expect(screen.getByText('JW')).toBeInTheDocument();
        expect(screen.getByText('AC')).toBeInTheDocument();
    });

    test('renders plan type badges', () => {
        render(<Testimonials />);
        expect(screen.getByText(PlanType.PLAN_TYPE_PERSONALIZED_COACHING)).toBeInTheDocument();
        expect(screen.getByText(PlanType.PLAN_TYPE_TWELVE_WEEK_MARATHON)).toBeInTheDocument();
    });

    test('renders correct star counts', () => {
        render(<Testimonials />);
        expect(screen.queryByText('★★★★★☆☆☆☆☆')).not.toBeInTheDocument();
        expect(screen.getByText('★★★★★')).toBeInTheDocument();
        expect(screen.getByText('★★★★☆')).toBeInTheDocument();
    });

    test('renders nothing when testimonials list is empty', () => {
        mockTestimonials = [];
        const { container } = render(<Testimonials />);
        expect(container.querySelector('.testimonial-card')).toBeNull();
    });
});
