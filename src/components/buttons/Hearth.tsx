import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";
interface props {
    size:number,
    active:boolean
}
function Hearth({size, active, ...props}: SvgProps&props) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 22"
      fill="none"
    //   xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M20.84 3.61a5.5 5.5 0 00-7.78 0L12 4.67l-1.06-1.06a5.501 5.501 0 10-7.78 7.78l1.06 1.06L12 20.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78v0z"
        stroke={active ?"#FD0000": "#000"}
        fill={active ?"#FD0000": "none"}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default Hearth;