import '@testing-library/jest-dom';
import { fireEvent, render, screen, within } from '@testing-library/react';
import CareerHill from '../CareerHill';
import { BLOCKS, heightAt, MARKERS, NARROW_HILL, WIDE_HILL } from '../hillModel';
import { getFadeOpacity } from '../useScrollFade';

// Both layouts are in the page and CSS picks one, so tests look at the first (wide) one.
const getButton = (name: string) => screen.getAllByRole('button', { name })[0];

// The events a phone sends for one tap.
const tap = (button: HTMLElement) => {
    fireEvent.pointerDown(button, { pointerType: 'touch' });
    fireEvent.pointerEnter(button, { pointerType: 'touch' });
    fireEvent.pointerLeave(button, { pointerType: 'touch' });
    fireEvent.focus(button);
    fireEvent.click(button);
};

describe('CareerHill', () => {
    test('hides every label and card at first', () => {
        const { container } = render(<CareerHill />);
        [...MARKERS, ...BLOCKS].forEach(({ name }) => {
            expect(within(container).queryByText(name)).not.toBeInTheDocument();
        });
    });

    test('shows a label while its dot is hovered', () => {
        render(<CareerHill />);
        fireEvent.pointerEnter(getButton('Marathon PR'), { pointerType: 'mouse' });
        expect(screen.getByText('Marathon PR')).toBeInTheDocument();
        fireEvent.pointerLeave(getButton('Marathon PR'), { pointerType: 'mouse' });
        expect(screen.queryByText('Marathon PR')).not.toBeInTheDocument();
    });

    test('a second tap closes an open item', () => {
        render(<CareerHill />);
        tap(getButton('Speed block'));
        expect(screen.getByText('Speed block')).toBeInTheDocument();
        tap(getButton('Speed block'));
        expect(screen.queryByText('Speed block')).not.toBeInTheDocument();
    });

    test('opens one item at a time', () => {
        render(<CareerHill />);
        tap(getButton('Base block'));
        tap(getButton('Still loving it'));
        expect(screen.queryByText('Base block')).not.toBeInTheDocument();
        expect(screen.getByText('Still loving it')).toBeInTheDocument();
    });
});

describe('hillModel', () => {
    test.each([WIDE_HILL, NARROW_HILL])('has a place for every dot and block', (layout) => {
        expect(layout.points).toHaveLength(MARKERS.length + 2);
        expect(layout.labelShift).toHaveLength(MARKERS.length);
        expect(layout.labelBelow).toHaveLength(MARKERS.length);
        expect(layout.blocks).toHaveLength(BLOCKS.length);
    });

    test('heightAt passes through the points', () => {
        WIDE_HILL.points.forEach(([x, y]) => expect(heightAt(WIDE_HILL.points, x)).toBeCloseTo(y, 1));
    });
});

describe('getFadeOpacity', () => {
    test('is faint below the window and solid once in view', () => {
        expect(getFadeOpacity(800, 400, 800, 800)).toBeCloseTo(0.08);
        expect(getFadeOpacity(400, 400, 800, 800)).toBe(1);
    });

    test('stays solid after being scrolled past', () => {
        expect(getFadeOpacity(-900, 400, 800, 800)).toBe(1);
    });
});
