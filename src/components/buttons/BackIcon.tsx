import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";

function BackIcon(props: SvgProps) {
  return (
    <Svg
      width={50}
      height={50}
      fill="none"
      viewBox="0 0 200 200"
    //   xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
       <Path
        d="M100 183.333c46.024 0 83.333-37.309 83.333-83.333S146.024 16.667 100 16.667 16.667 53.977 16.667 100c0 46.024 37.31 83.333 83.333 83.333zM125 75l-50 50M75 75l50 50"
        stroke="#000"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default BackIcon;