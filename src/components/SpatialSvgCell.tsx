import { useId } from 'react';
import { SpatialCellSpec } from '../types/exam';

interface SpatialSvgCellProps {
  spec: SpatialCellSpec;
  size?: number;
}

export function SpatialSvgCell({ spec, size = 84 }: SpatialSvgCellProps) {
  const uid = useId().replace(/:/g, '');
  const patternId = `stripe-${uid}`;

  if (spec.isQuestionMark) {
    return (
      <div
        style={{ width: size, height: size }}
        className="flex items-center justify-center rounded-lg border-2 border-dashed border-[#B87D14] bg-[#FAF4E8] text-[#9A6408] font-mono text-2xl font-bold select-none"
      >
        ?
      </div>
    );
  }

  const count = spec.count ?? 1;

  const getFill = () => {
    if (spec.fill === 'solid') return '#241811';
    if (spec.fill === 'striped') return `url(#${patternId})`;
    return 'none';
  };

  const renderShapeAt = (cx: number, cy: number, scale: number, keyIdx: number) => {
    const strokeColor = '#241811';
    const strokeWidth = count > 1 ? 2.2 : 2.5;
    const fillVal = getFill();
    const transform = `translate(${cx}, ${cy}) rotate(${spec.rotation}) scale(${scale})`;

    let shapeEl = null;
    switch (spec.shape) {
      case 'triangle':
        shapeEl = <polygon points="0,-24 22,18 -22,18" fill={fillVal} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />;
        break;
      case 'square':
        shapeEl = <rect x="-20" y="-20" width="40" height="40" fill={fillVal} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />;
        break;
      case 'diamond':
        shapeEl = <polygon points="0,-24 22,0 0,24 -22,0" fill={fillVal} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />;
        break;
      case 'pentagon':
        shapeEl = <polygon points="0,-24 23,-7 14,20 -14,20 -23,-7" fill={fillVal} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />;
        break;
      case 'hexagon':
        shapeEl = <polygon points="0,-24 21,-12 21,12 0,24 -21,12 -21,-12" fill={fillVal} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />;
        break;
      case 'circle':
        shapeEl = <circle cx="0" cy="0" r="21" fill={fillVal} stroke={strokeColor} strokeWidth={strokeWidth} />;
        break;
      case 'arrow':
        shapeEl = (
          <polygon
            points="0,-25 18,-5 7,-5 7,24 -7,24 -7,-5 -18,-5"
            fill={fillVal}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        );
        break;
    }

    return (
      <g key={keyIdx} transform={transform}>
        {shapeEl}
      </g>
    );
  };

  const renderPositions = () => {
    if (count === 1) return [renderShapeAt(50, 50, 1, 0)];
    if (count === 2) return [renderShapeAt(32, 50, 0.56, 0), renderShapeAt(68, 50, 0.56, 1)];
    if (count === 3) {
      return [
        renderShapeAt(50, 30, 0.48, 0),
        renderShapeAt(31, 68, 0.48, 1),
        renderShapeAt(69, 68, 0.48, 2),
      ];
    }
    return [
      renderShapeAt(32, 32, 0.44, 0),
      renderShapeAt(68, 32, 0.44, 1),
      renderShapeAt(32, 68, 0.44, 2),
      renderShapeAt(68, 68, 0.44, 3),
    ];
  };

  const renderDot = () => {
    if (!spec.innerDot) return null;
    const coords: Record<NonNullable<SpatialCellSpec['dotPosition']>, [number, number]> = {
      top: [50, 14],
      right: [86, 50],
      bottom: [50, 86],
      left: [14, 50],
      center: [50, 50],
    };
    const [dx, dy] = coords[spec.dotPosition ?? 'center'];
    return <circle cx={dx} cy={dy} r="5.5" fill="#B87D14" />;
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="bg-white border border-[#DDD5C7] rounded-lg shrink-0"
      aria-hidden="true"
    >
      <defs>
        <pattern id={patternId} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#241811" strokeWidth="2.5" />
        </pattern>
      </defs>
      {renderPositions()}
      {renderDot()}
    </svg>
  );
}
