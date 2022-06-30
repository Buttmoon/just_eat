import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";

function BackIconTwo({fill, size, ...props}: SvgProps&{fill?:string, size?:number}) {
  return (
    <Svg
      width={size || 24}
      height={size || 24}
      fill={fill || "none"}
      {...props}
      viewBox="0 0 24 24"
    >
      <Path
        d="M11.03 8.53a.75.75 0 10-1.06-1.06l-4 4a.748.748 0 000 1.06l4 4a.75.75 0 101.06-1.06l-2.72-2.72H18a.75.75 0 000-1.5H8.31l2.72-2.72z"
        fill={fill || "#13202F"}
      />
    </Svg>
  );
}

export default BackIconTwo;