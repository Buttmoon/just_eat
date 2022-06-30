import * as React from "react";
import Svg, { SvgProps, Rect, Path } from "react-native-svg";

function WrongIcon({size, ...props}: SvgProps&{size?:number}) {
  return (
    <Svg
      width={size || 24}
      height={size || 24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <Rect width={24} height={24} rx={12} fill="#C72129" />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.066 8.995a.75.75 0 00-1.06-1.06L12 10.938 8.995 7.934a.75.75 0 00-1.061 1.06L10.939 12l-3.005 3.005a.75.75 0 001.06 1.06L12 13.062l3.005 3.005a.75.75 0 001.06-1.06L13.06 12l3.006-3.005z"
        fill="#fff"
      />
    </Svg>
  );
}

export default WrongIcon;