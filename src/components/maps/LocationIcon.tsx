import * as React from "react";
import Svg, { SvgProps, Path } from "react-native-svg";

function LocationIcon({progress,...props}: SvgProps&{progress?:any}) {
  return (
    <Svg
      width={30}
      height={30}
      viewBox="0 0 362 388"
      fill="none"
      {...props}
    >
      <Path
        d="M181 388L75.663 162.194C40.406 86.616 95.577 0 178.975 0a1553256988.219 1553256988.219 0 004.05 0c83.398 0 138.569 86.616 103.312 162.194L181 388z"
        fill="#13202F"
      />
    </Svg>
  );
}
function LocationIcon2({progress,...props}: SvgProps&{progress?:any}){
  return (
    <Svg
      width={30}
      height={30}
      fill="none"
      viewBox="0 0 362 388"
      {...props}
    >
      <Path
        fill="#13202F"
        d="M21.957 11.25a1.41 1.41 0 00-1.238-.75 1.357 1.357 0 00-1.244.74l-.192.38a98.89 98.89 0 00-6.982 17.987c-.185.663.164 1.215.58 1.48a1.37 1.37 0 001.507-.01l5.402-3.613c.67-.448 1.62-.442 2.321.036l5.515 3.755a1.372 1.372 0 001.505.039c.431-.268.76-.831.558-1.49a104.792 104.792 0 00-7.53-18.17l-.202-.385z"
      ></Path>
    </Svg>
  );
}

export default {LocationIcon,LocationIcon2};