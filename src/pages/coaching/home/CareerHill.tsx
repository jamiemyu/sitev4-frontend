import React, { useRef, useState } from 'react';
import { Block, BLOCKS, heightAt, HillLayout, MARKERS, NARROW_HILL, percent, toPath, WIDE_HILL } from './hillModel';
import { useScrollFade } from './useScrollFade';

import './CareerHill.css';

const DESCRIPTION = 'Years of running as a line that climbs over time: a half marathon, all-around fitness, '
    + 'a marathon PR, a planned break, a 5K time trial, and still loving it.';

const HEART_PATH = 'M0 11 C-5 7 -12 2 -12 -4 C-12 -8 -9 -11 -5.5 -11 C-3 -11 -1 -9.5 0 -7.5 '
    + 'C1 -9.5 3 -11 5.5 -11 C9 -11 12 -8 12 -4 C12 2 5 7 0 11 Z';

const BlockShape: React.FC<{ block: Block }> = ({ block }) => {
    const toArea = (line: string) => `${line} L240 54 L0 54 Z`;
    return (
        <svg className="hill-card-shape" viewBox="0 0 240 54" preserveAspectRatio="none" aria-hidden="true">
            <path d={toArea(block.outline)} fill={block.accent ?? block.fill} />
            {block.lowerOutline && <path d={toArea(block.lowerOutline)} fill={block.fill} />}
            <path d={block.outline} fill="none" stroke="#2F6165" strokeWidth={2.5} strokeLinecap="round"
                vectorEffect="non-scaling-stroke" />
        </svg>
    );
};

const Hill: React.FC<{ layout: HillLayout }> = ({ layout }) => {
    // Only one block or dot is open at a time, keyed by name.
    const [openName, setOpenName] = useState<string | null>(null);
    const closeOnClick = useRef(false);
    const drawing = useScrollFade<SVGSVGElement>();

    const { width, height, points } = layout;
    const line = toPath(points);
    const ground = `${line} L${width} ${height} L0 ${height} Z`;
    const clipId = `hill-${layout.id}`;

    // Hover and focus open an item. On touch, tapping an open item closes it.
    const getButtonProps = (name: string) => ({
        type: 'button' as const,
        'aria-label': name,
        'aria-expanded': openName === name,
        onPointerDown: (event: React.PointerEvent) => {
            closeOnClick.current = event.pointerType === 'touch' && openName === name;
        },
        onPointerEnter: (event: React.PointerEvent) => {
            if (event.pointerType === 'mouse') {
                setOpenName(name);
            }
        },
        onPointerLeave: (event: React.PointerEvent) => {
            if (event.pointerType === 'mouse') {
                setOpenName(current => current === name ? null : current);
            }
        },
        onFocus: () => setOpenName(name),
        onBlur: () => setOpenName(current => current === name ? null : current),
        onClick: () => {
            setOpenName(closeOnClick.current ? null : name);
            closeOnClick.current = false;
        },
    });

    const renderMarker = (index: number) => {
        const [x, y] = points[index + 1];
        const { name, kind } = MARKERS[index];
        if (kind === 'heart') {
            return <path key={name} transform={`translate(${x} ${y}) scale(${layout.heartScale})`} d={HEART_PATH}
                fill="#DD7230" stroke="#FFFFFF" strokeWidth={6.5} strokeLinejoin="round" paintOrder="stroke" />;
        }
        const isRest = kind === 'rest';
        return <circle key={name} cx={x} cy={y} r={isRest ? layout.dotRadius - 1 : layout.dotRadius}
            fill={isRest ? '#FFFFFF' : '#3A2C32'} stroke={isRest ? '#3A2C32' : '#FFFFFF'} strokeWidth={layout.dotStroke} />;
    };

    const renderBlockButton = (block: Block, index: number) => {
        const [x, blockWidth] = layout.blocks[index];
        const center = x + blockWidth / 2;
        const top = heightAt(points, center);
        return (
            <React.Fragment key={block.name}>
                <button {...getButtonProps(block.name)} className="hill-block" style={{
                    left: percent(center - layout.blockTapWidth / 2, width),
                    top: percent(top - 8, height),
                    width: percent(layout.blockTapWidth, width),
                    height: percent(layout.blockBottom - top + 8, height),
                }} />
                {openName === block.name && (
                    <div className="hill-card" style={layout.id === 'wide' ? {
                        left: `max(16px, calc(${percent(center, width)} - 246px))`,
                        bottom: percent(height - top + 16, height),
                    } : undefined}>
                        <p className="hill-card-title">{block.name}</p>
                        <BlockShape block={block} />
                    </div>
                )}
            </React.Fragment>
        );
    };

    const renderMarkerButton = (index: number) => {
        const [x, y] = points[index + 1];
        const { name } = MARKERS[index];
        return (
            <React.Fragment key={name}>
                <button {...getButtonProps(name)} className="hill-dot"
                    style={{ left: percent(x, width), top: percent(y, height) }} />
                {openName === name && (
                    <p className="hill-label" style={{
                        left: percent(x, width),
                        bottom: layout.labelBelow[index] ? undefined : `calc(${percent(height - y, height)} + var(--label-gap))`,
                        top: layout.labelBelow[index] ? `calc(${percent(y, height)} + var(--label-gap))` : undefined,
                        transform: `translateX(-${layout.labelShift[index]}%)`,
                    }}>{name}</p>
                )}
            </React.Fragment>
        );
    };

    return (
        <div className={`hill hill-${layout.id}`}>
            <svg ref={drawing} className="hill-drawing" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={DESCRIPTION}>
                <defs>
                    <clipPath id={clipId}><path d={ground} /></clipPath>
                </defs>
                <path d={ground} fill="#C2D3BC" />
                <g clipPath={`url(#${clipId})`}>
                    {layout.blocks.map(([x, blockWidth], index) => (
                        <rect key={BLOCKS[index].name} x={x} y={0} width={blockWidth} height={layout.blockBottom} rx={4}
                            fill="#F2B48F" fillOpacity={openName === BLOCKS[index].name ? 1 : 0.8} />
                    ))}
                </g>
                <path d={line} fill="none" stroke="#2F6165" strokeWidth={layout.lineWidth} />
                {MARKERS.map((_, index) => renderMarker(index))}
            </svg>
            {BLOCKS.map(renderBlockButton)}
            {MARKERS.map((_, index) => renderMarkerButton(index))}
        </div>
    );
};

// The narrow drawing is laid out separately so dots stay far enough apart to tap. CSS shows one at a time.
const CareerHill: React.FC = () => (
    <>
        <Hill layout={WIDE_HILL} />
        <Hill layout={NARROW_HILL} />
    </>
);

export default CareerHill;
