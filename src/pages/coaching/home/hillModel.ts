// Geometry and content for the "running career" hill on the coaching home page.
// Positions are in SVG units and turned into percentages so buttons and labels line up at any width.

export type Point = [x: number, y: number];

export interface Marker {
    name: string;
    kind: 'milestone' | 'rest' | 'heart';
}

export interface Block {
    name: string;
    fill: string;
    outline: string;
    // Two-layer shapes only: the upper layer's colour, and the line where the lower layer ends.
    accent?: string;
    lowerOutline?: string;
}

export interface HillLayout {
    id: 'wide' | 'narrow';
    width: number;
    height: number;
    // First and last points are the edges of the drawing. The ones between match MARKERS.
    points: Point[];
    // Left edge and width of each block, matching BLOCKS.
    blocks: [x: number, width: number][];
    blockBottom: number;
    blockTapWidth: number;
    dotRadius: number;
    dotStroke: number;
    lineWidth: number;
    heartScale: number;
    // How far each label shifts left, as a share of its own width, and whether it sits under its dot.
    labelShift: number[];
    labelBelow: boolean[];
}

const SAGE = '#C2D3BC';
const TEAL = '#A3C4C2';

export const MARKERS: Marker[] = [
    { name: 'Half marathon', kind: 'milestone' },
    { name: 'All-around fitness', kind: 'milestone' },
    { name: 'Marathon PR', kind: 'milestone' },
    { name: 'A planned break', kind: 'rest' },
    { name: '5K time trial', kind: 'milestone' },
    { name: 'Still loving it', kind: 'heart' },
];

export const BLOCKS: Block[] = [
    { name: 'Base block', fill: SAGE, outline: 'M0 42 C80 40 140 20 240 13' },
    { name: 'Strength block', fill: TEAL, outline: 'M0 27 C90 26 150 12 240 7', accent: '#8F6F89', lowerOutline: 'M0 31 L240 31' },
    { name: 'Marathon block', fill: TEAL, outline: 'M0 44 C60 40 110 7 160 7 C198 7 204 35 240 38' },
    { name: 'Return block', fill: SAGE, outline: 'M0 50 C110 49 160 34 240 25' },
    { name: 'Speed block', fill: TEAL, outline: 'M0 30 C130 30 170 13 240 6', accent: '#F2B48F', lowerOutline: 'M0 34 L240 34' },
];

export const WIDE_HILL: HillLayout = {
    id: 'wide',
    width: 1280,
    height: 400,
    points: [[0, 340], [110, 302], [330, 258], [550, 172], [770, 228], [980, 190], [1180, 138], [1280, 122]],
    blocks: [[205, 30], [372, 30], [470, 30], [828, 20], [905, 20]],
    blockBottom: 362,
    blockTapWidth: 56,
    dotRadius: 11,
    dotStroke: 5,
    lineWidth: 4,
    heartScale: 1.45,
    labelShift: [50, 50, 50, 50, 50, 50],
    labelBelow: [false, false, false, false, false, false],
};

export const NARROW_HILL: HillLayout = {
    id: 'narrow',
    width: 390,
    height: 366,
    points: [[0, 322], [24, 302], [76, 266], [166, 200], [222, 240], [304, 216], [356, 184], [390, 174]],
    blocks: [[45.5, 9], [99.5, 9], [133.5, 9], [244.5, 7], [278.5, 7]],
    blockBottom: 322,
    blockTapWidth: 34,
    dotRadius: 8,
    dotStroke: 3.5,
    lineWidth: 3.5,
    heartScale: 1.05,
    labelShift: [12, 43.5, 50, 50, 73, 78],
    labelBelow: [true, false, false, true, false, false],
};

// A smooth line through the points, level at each one.
export const toPath = (points: Point[]): string =>
    points.slice(1).reduce((path, [x, y], i) => {
        const [previousX, previousY] = points[i];
        const middle = (previousX + x) / 2;
        return `${path} C${middle} ${previousY} ${middle} ${y} ${x} ${y}`;
    }, `M${points[0][0]} ${points[0][1]}`);

// Height of that line at a given x.
export const heightAt = (points: Point[], x: number): number => {
    const next = Math.max(1, points.findIndex(([pointX]) => pointX >= x));
    const [[x0, y0], [x1, y1]] = [points[next - 1], points[next]];
    const middle = (x0 + x1) / 2;
    const along = (a: number, b: number, c: number, d: number, t: number) =>
        (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d;
    let low = 0;
    let high = 1;
    for (let i = 0; i < 30; i++) {
        const t = (low + high) / 2;
        if (along(x0, middle, middle, x1, t) < x) {
            low = t;
        } else {
            high = t;
        }
    }
    return along(y0, y0, y1, y1, (low + high) / 2);
};

export const percent = (value: number, total: number): string => `${((value / total) * 100).toFixed(2)}%`;
