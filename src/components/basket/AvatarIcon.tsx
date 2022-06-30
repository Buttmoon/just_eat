import * as React from "react";
import Svg, { SvgProps, G, Circle, Path, Defs } from "react-native-svg";
/* SVGR has dropped some elements not supported by react-native-svg: filter */

function AvatarIcon({size,...props}: SvgProps&{size?:number}) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 183 183"
      fill="none"
      {...props}
    >
      <G>
        <Circle cx={91.5} cy={91.5} r={72.5} fill="#fff" />
        <Circle
          cx={91.5}
          cy={91.5}
          r={70.5}
          stroke="#13202F"
          strokeOpacity={0.15}
          strokeWidth={4}
        />
      </G>
      <Path
        d="M128.667 132.25v-9.167a18.333 18.333 0 00-18.334-18.333H73.667a18.334 18.334 0 00-18.334 18.333v9.167"
        stroke="#13202F"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M92 86.417c10.125 0 18.333-8.208 18.333-18.334 0-10.125-8.208-18.333-18.333-18.333-10.125 0-18.333 8.208-18.333 18.333 0 10.126 8.208 18.334 18.333 18.334z"
        stroke="#13202F"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Defs></Defs>
    </Svg>
  );
}

export default AvatarIcon;