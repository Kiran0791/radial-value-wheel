import React from "react";
import { arc } from "d3-shape";

export default function RadialValueWheel({
    data,
    size = 360,
    maxValue = 12,

    outerSegmentColor = "#4b4b4b",
    innerSegmentColor = "#e6e1dc",
    labelColor = "#111",
    valueColor = "#111",

    innerRadius = 70,
    outerRadius = 165,
    valueMaxRadius = 150,

    gapAngle = 0.035,
    cornerRadius = 14,

    onSegmentClick,
}) {
    const cx = size / 2;
    const cy = size / 2;
    const sliceAngle = (2 * Math.PI) / data.length;

    return (
        <svg width={size} height={size}>
            <g transform={`translate(${cx}, ${cy})`}>
                {data.map((item, index) => {
                    const startAngle = index * sliceAngle;
                    const endAngle = startAngle + sliceAngle;

                    const valueRadius =
                        innerRadius +
                        (item.value / maxValue) *
                        (valueMaxRadius - innerRadius);

                    const baseArc = arc()
                        .innerRadius(innerRadius)
                        .outerRadius(outerRadius)
                        .startAngle(startAngle)
                        .endAngle(endAngle)
                        .padAngle(gapAngle)
                        .cornerRadius(cornerRadius);

                    const valueArc = arc()
                        .innerRadius(innerRadius)
                        .outerRadius(valueRadius)
                        .startAngle(startAngle)
                        .endAngle(endAngle)
                        .padAngle(gapAngle)
                        .cornerRadius(cornerRadius);

                    const midAngle = (startAngle + endAngle) / 2;

                    const labelRadius = outerRadius + 12;
                    const lx = Math.cos(midAngle - Math.PI / 2) * labelRadius;
                    const ly = Math.sin(midAngle - Math.PI / 2) * labelRadius;

                    const handleClick = () => {
                        onSegmentClick?.({
                            index,
                            label: item.label,
                            value: item.value,
                        });
                    };

                    return (
                        <g
                            key={item.label}
                            onClick={handleClick}
                            style={{
                                cursor: onSegmentClick ? "pointer" : "default",
                            }}
                        >
                            {/* Outer fixed segment */}
                            <path d={baseArc()} fill={outerSegmentColor} />

                            {/* Inner value fill */}
                            <path d={valueArc()} fill={innerSegmentColor} />

                            {/* Value */}
                            <text
                                x={Math.cos(midAngle - Math.PI / 2) * (innerRadius + 22)}
                                y={Math.sin(midAngle - Math.PI / 2) * (innerRadius + 22)}
                                textAnchor="middle"
                                dominantBaseline="middle"
                                fontSize="18"
                                fontWeight="600"
                                fill={valueColor}
                            >
                                {item.value}
                            </text>

                            {/* Label (TOP of segment) */}
                            <text
                                x={lx}
                                y={ly}
                                textAnchor="middle"
                                dominantBaseline="middle"
                                fontSize="11"
                                fill={labelColor}
                            >
                                {item.label}
                            </text>
                        </g>
                    );
                })}
            </g>
        </svg>
    );
}
