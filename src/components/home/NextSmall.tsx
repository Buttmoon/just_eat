import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";

function NextSmall({size, ...props}: SvgProps&{size?:number}) {
  return (
    <Svg
      width={size || 9}
      height={size || 9}
      viewBox="0 0 9 8"
      fill="none"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2.977 1.329a.591.591 0 01.796 0l3 2.8a.5.5 0 010 .742l-3 2.8a.591.591 0 01-.796 0 .5.5 0 010-.742L5.58 4.5 2.977 2.071a.5.5 0 010-.742z"
        fill="#98A0A9"
      />
    </Svg>
  );
}

export default NextSmall;