import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";
import { Colors } from "../tools";

function RightArrow({size, ...props}: SvgProps&{size?:number}) {
  return (
    <Svg
      width={size || 24}
      height={size || 24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M9.97 7.47a.75.75 0 011.06 0l4 4a.75.75 0 010 1.06l-4 4a.75.75 0 11-1.06-1.06L13.44 12 9.97 8.53a.75.75 0 010-1.06z"
        fill={Colors.gray}
      />
    </Svg>
  );
}

export default RightArrow;