import * as React from "react";
import Animated, { Extrapolate, interpolate, useAnimatedProps, useAnimatedStyle } from "react-native-reanimated";
import Svg, { SvgProps, G, Rect, Path, Defs } from "react-native-svg";
/* SVGR has dropped some elements not supported by react-native-svg: filter */
interface props{
  progress?:any
}
const AnimatedSvg = Animated.createAnimatedComponent(Svg);
function AddBigIcon({progress,...props}: SvgProps&props) {
  const scale = useAnimatedStyle(()=>{
    return {
      transform:[{
        scale:interpolate(progress.value, [0,1], [1.1, 1], Extrapolate.CLAMP)
      }]
    }
  })
  return (
    <AnimatedSvg
    width={106}
    height={56}
    style={scale}
    // animatedProps={_props}
      fill="none"
    //   xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* <G > */}
        <G>
          <Rect x={12} y={8} width={82} height={32} rx={16} fill="#fff" />
          <Path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M59.03 19.97a.75.75 0 010 1.06l-7 7a.75.75 0 01-1.06 0l-4-4a.75.75 0 111.06-1.06l3.47 3.47 6.47-6.47a.75.75 0 011.06 0z"
            fill="#27AE60"
          />
          <Rect
            x={13}
            y={9}
            width={80}
            height={30}
            rx={15}
            stroke="#27AE60"
            strokeWidth={2}
          />
        </G>
      {/* </G> */}
      <Defs></Defs>
    </AnimatedSvg>
  );
}

export default AddBigIcon;