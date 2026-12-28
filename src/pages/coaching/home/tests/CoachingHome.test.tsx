import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import About from '../../about/About';
import CoachingHome from '../CoachingHome';

jest.mock('react-calendly', () => ({
    InlineWidget: ({ url }: { url: string }) => <div data-testid="calendly">{url}</div>,
}));

beforeEach(() => {
    window.scrollTo = jest.fn();
});

describe('CoachingHome', () => {
    test('lists both plans with their prices', () => {
        render(<MemoryRouter><CoachingHome /></MemoryRouter>);
        expect(screen.getByRole('heading', { name: 'Personalized coaching' })).toBeInTheDocument();
        expect(screen.getByText('$175')).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Strength for runners' })).toBeInTheDocument();
        expect(screen.getByText('$100')).toBeInTheDocument();
    });

    test('shows the client quotes', () => {
        render(<MemoryRouter><CoachingHome /></MemoryRouter>);
        expect(screen.getByText(/so much more than just a training plan/)).toBeInTheDocument();
        expect(screen.getByText('Dale E., Napa Half Marathon 1:28:21, CIM 3:18:38')).toBeInTheDocument();
        expect(screen.getByText(/Anyone can work with Jamie/)).toBeInTheDocument();
    });

    test('shows the booking calendar', () => {
        render(<MemoryRouter><CoachingHome /></MemoryRouter>);
        expect(screen.getByTestId('calendly')).toHaveTextContent('https://calendly.com/jamieminyu/30min');
    });
});

describe('About', () => {
    test('links to booking', () => {
        render(<MemoryRouter><About /></MemoryRouter>);
        expect(screen.getByRole('link', { name: 'Book a 30-minute call' })).toHaveAttribute('href', '/coaching#book');
    });
});
