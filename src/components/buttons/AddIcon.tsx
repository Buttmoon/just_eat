import * as React from "react";
import Svg, { SvgProps, G, Rect, Path, Defs } from "react-native-svg";
/* SVGR has dropped some elements not supported by react-native-svg: filter */

function AddIcon(props: SvgProps) {
  return (
    <Svg
      width={45}
      height={45}
      fill="none"
    //   xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G>
        <G>
          <Rect x={12} y={8} width={32} height={32} rx={16} fill="#fff" />
          <Path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M28.75 19a.75.75 0 00-1.5 0v4.25H23a.75.75 0 000 1.5h4.25V29a.75.75 0 001.5 0v-4.25H33a.75.75 0 000-1.5h-4.25V19z"
            fill="#000"
          />
        </G>
      </G>
      <Defs></Defs>
    </Svg>
  );
}

export default AddIcon;