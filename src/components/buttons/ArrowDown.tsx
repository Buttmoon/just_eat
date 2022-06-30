import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";

function ArrowDown(props: SvgProps) {
  return (
    <Svg
      width={29}
      height={30}
      style={{
          marginHorizontal:5,
          marginTop:3
      }}
      fill="none"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.53 9.47a.75.75 0 010 1.06l-4 4a.75.75 0 01-1.06 0l-4-4a.75.75 0 111.06-1.06L12 12.94l3.47-3.47a.75.75 0 011.06 0z"
        fill="#13202F"
      />
    </Svg>
  );
}

export default ArrowDown;