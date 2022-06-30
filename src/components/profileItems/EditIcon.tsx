import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";

function EditIcon({size, ...props}: SvgProps&{size?:number}) {
  return (
    <Svg
      width={size || 24}
      height={size || 24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <Path
        d="M23.154 3.987L20.033.873c-.643-.802-2.61-1.478-4.092 0L1.667 15.063a1.005 1.005 0 00-.304.764l-1.33 6.941c-.206.793.584 1.302 1.124 1.224l7.213-1.43c.206 0 .358-.102.51-.254L23.154 8.123c1.128-1.126 1.128-3.01 0-4.136zm-5.78-1.733c.309-.358.922-.358 1.28 0l.85.832-14.215 14.18-1.477-1.488L17.374 2.254zM3.002 17.82l3.16 3.152-3.93.773.77-3.925zM21.775 6.64L8.193 20.189 6.716 18.7l14.23-14.196.824.808c.451.48.24 1.087.005 1.327z"
        fill="#98A0A9"
      />
    </Svg>
  );
}

export default EditIcon;