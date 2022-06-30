import * as React from "react";
import Svg, { SvgProps, G, Path, Defs } from "react-native-svg";
/* SVGR has dropped some elements not supported by react-native-svg: filter */

function ProfileIconsNew({size,...props}: SvgProps&{size?:number}) {
  return (
    <Svg
      width={size || 50}
      height={size || 50}
      viewBox="0 0 50 50"
      fill="none"
      {...props}
    >
      <G>
      <Path
        d="M0 25C0 11.193 11.193 0 25 0s25 11.193 25 25-11.193 25-25 25S0 38.807 0 25z"
        fill="#fff"
      />
      <Path
        d="M25 14a5 5 0 100 10 5 5 0 000-10zM19.666 26.667a5 5 0 00-5 5v1.584a2.05 2.05 0 001.72 2.023 53.464 53.464 0 0017.228 0 2.05 2.05 0 001.72-2.023v-1.584a5 5 0 00-5-5h-.455c-.246 0-.49.039-.725.115L28 27.159a9.666 9.666 0 01-6 0l-1.155-.377a2.335 2.335 0 00-.724-.115h-.454z"
        fill="#98A0A9"
      />
      </G>
    </Svg>
  );
}

export default ProfileIconsNew;