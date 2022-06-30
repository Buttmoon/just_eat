import * as React from "react";
import Svg, { SvgProps, G, Rect, Path, Defs } from "react-native-svg";
import { Colors } from "../../tools";
/* SVGR has dropped some elements not supported by react-native-svg: filter */

function AddedIcon(props: SvgProps) {
  return (
    <Svg
      width={56}
      height={56}
      fill="none"
     // xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G>
        <G>
          <Rect x={12} y={8} width={32} height={32} rx={16} fill="#fff" />
          <Path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M34.03 19.97a.75.75 0 010 1.06l-7 7a.75.75 0 01-1.06 0l-4-4a.75.75 0 111.06-1.06l3.47 3.47 6.47-6.47a.75.75 0 011.06 0z"
            fill={Colors.glebcolor}
          />
          <Rect
            x={13}
            y={9}
            width={30}
            height={30}
            rx={15}
            stroke={Colors.glebcolor}
            strokeWidth={2}
          />
        </G>
      </G>
      <Defs></Defs>
    </Svg>
  );
}

export default AddedIcon;