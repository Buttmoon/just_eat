import * as React from "react";
import Svg, { SvgProps, G, Path, Defs, EMaskUnits,  } from "react-native-svg";
/* SVGR has dropped some elements not supported by react-native-svg: filter */

function BorderProfile({size, ...props}: SvgProps&{size?:number}) {
  return (
    <Svg
      width={size || 136}
      height={size || 136}
      viewBox="0 0 136 136"
      fill="none"
      {...props}
    >
     <G>
        <Path
          d="M14 64c0-29.823 24.177-54 54-54s54 24.177 54 54-24.177 54-54 54-54-24.177-54-54z"
          fill="#fff"
        />
      </G>
    </Svg>
  );
}

export default BorderProfile;