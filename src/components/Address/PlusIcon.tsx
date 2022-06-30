import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";

function PlusIcon({size, fill,...props}: SvgProps&{
    size?:number,
    fill?:string
}) {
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
        d="M12.75 7a.75.75 0 00-1.5 0v4.25H7a.75.75 0 000 1.5h4.25V17a.75.75 0 001.5 0v-4.25H17a.75.75 0 000-1.5h-4.25V7z"
        fill={fill ? fill : "#000"}
      />
    </Svg>
  );
}

export default PlusIcon;