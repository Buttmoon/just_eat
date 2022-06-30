import { boolean } from "mobx-state-tree/dist/internal";
import * as React from "react";
import { TouchableOpacity, TouchableOpacityProps } from "react-native";
import Svg, { SvgProps, Rect, Path } from "react-native-svg";

function PlusIcon(props: TouchableOpacityProps&{exist?:boolean}) {
  return (
    <TouchableOpacity {...props} >
    <Svg
      width={50}
      height={50}
      fill="none"
    //   xmlns="http://www.w3.org/2000/svg"
    >
      <Rect width={50} height={50} rx={25} fill={props.exist ? "#4390E6" : "#cf0000"} />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M25.75 20a.75.75 0 00-1.5 0v4.25H20a.75.75 0 000 1.5h4.25V30a.75.75 0 001.5 0v-4.25H30a.75.75 0 000-1.5h-4.25V20z"
        fill="#fff"
      />
    </Svg>
    </TouchableOpacity>
  );
}

export default PlusIcon;