import * as React from "react";
import Svg, { SvgProps, G, Rect, Path, Defs } from "react-native-svg";
/* SVGR has dropped some elements not supported by react-native-svg: filter */
interface props {
  colors?:string[],
  size?:number
}
function CloseIcon({colors=["#fff", "#000"], size=74,...props}: SvgProps&props) {
  return (
    <Svg
      width={size}
      height={size}
      fill="none"
      viewBox="0 0 74 74"
    //   xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
        <G>
          <Rect x={12} y={8} width={50} height={50} rx={25} fill={colors[0]} />
          <Path
            fillRule="evenodd"
            clipRule="evenodd"
            x={0}
            y={0}
            d="M41.066 29.995a.75.75 0 00-1.06-1.06L37 31.938l-3.005-3.005a.75.75 0 00-1.061 1.06L35.939 33l-3.005 3.005a.75.75 0 001.06 1.06L37 34.062l3.005 3.005a.75.75 0 001.06-1.06L38.06 33l3.006-3.005z"
            fill={colors[1]}
          />
        </G>
    </Svg>
  );
}

export default CloseIcon;