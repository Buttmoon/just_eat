import * as React from "react";
import { Marker } from "react-native-maps";
import Svg, { SvgProps, Path } from "react-native-svg";

export enum typesIcons {
    darkblue = "#13202F",
    blue = "#4390E6",
    orange = "#F4A300",
    pink = "#CB96ED"
}
export enum Sizes {
    big = 44,
    normal = 28
}
interface Props {
    color:typesIcons,
    size:Sizes,
    cords:{
        latitude: number;
        longitude: number;
      }
}

function MarkerIcon({color,cords, size, ...props}: SvgProps&Props) {
    const _size = size ? size : Sizes.normal;
    const _Color = color ? color : typesIcons.blue;
  return (
    <Marker style={{
        width: _size,
        height: _size
    }} coordinate={cords}>
    <Svg
      width={_size}
      height={_size}
      fill="none"
      {...props}
    >
      <Path
        d="M0 14C0 6.268 6.268 0 14 0s14 6.268 14 14-6.268 14-14 14S0 21.732 0 14z"
        fill={_Color}
      />
      <Path
      d="M17.713 9.847c-.775-1.06-2.334-1.503-3.458-1.503H9.77a.268.268 0 00-.253.36c.386 1.057 1.181 3.183 1.181 5.293 0 2.203-.787 4.264-1.174 5.3a.269.269 0 00.246.359h4.4a.268.268 0 00.252-.362c-.243-.648-.642-1.698-.906-2.932 1.161 0 2.91-.082 3.836-.944.94-.87 1.149-1.833 1.149-2.716 0-.884-.262-2.136-.788-2.855h.001zm-1.147 3.273c-.134 1.768-3.087 1.554-3.294 1.539a9.79 9.79 0 01-.024-.664c.008-.768.096-1.534.264-2.284.04-.166.088-.332.14-.497 0 0 3.06 0 2.916 1.908"
        fill="#fff"
      />
    </Svg>           
    </Marker>
  );
}

export default MarkerIcon;