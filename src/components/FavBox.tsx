import * as React from "react";
import Svg, {
  SvgProps,
  G,
  Rect,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg";
/* SVGR has dropped some elements not supported by react-native-svg: filter */

function FavBox(props: SvgProps) {
  return (
    <Svg
      width={72}
      height={72}
      fill="none"

      {...props}
    >
      <G
      //   filter="url(#prefix__filter0_i_355:180)"
      >
        <Rect width={72} height={72} rx={12} fill="#fff" />
      </G>
      <Rect
        x={1}
        y={1}
        width={70}
        height={70}
        rx={11}
        stroke="url(#prefix__paint0_linear_355:180)"
        strokeWidth={2}
      />
      <Defs>
        <LinearGradient
          id="prefix__paint0_linear_355:180"
          x1={0}
          y1={0}
          x2={47.855}
          y2={155.806}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#CB96ED" />
          <Stop offset={1} stopColor="#2D9CDB" />
        </LinearGradient>
      </Defs>
    </Svg>
  );
}

export default FavBox;