import * as React from "react";
import Svg, { SvgProps, Rect, Path } from "react-native-svg";

function CheckIcon(props: SvgProps) {
  return (
    <Svg
      width={24}
      height={24}
      fill="none"
    //   xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Rect width={24} height={24} rx={12} fill="#27AE60" />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.523 8.977c.22.22.22.576 0 .796l-5.25 5.25a.562.562 0 01-.796 0l-3-3a.562.562 0 11.796-.796l2.602 2.602 4.852-4.852c.22-.22.576-.22.796 0z"
        fill="#fff"
      />
    </Svg>
  );
}

export default CheckIcon;