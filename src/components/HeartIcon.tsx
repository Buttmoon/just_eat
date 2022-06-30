import * as React from "react";
import Animated, { interpolateColor, withSequence, useAnimatedProps, useSharedValue, withSpring } from "react-native-reanimated";
import Svg, { SvgProps, Rect, Path } from "react-native-svg";
const AnimatedPath = Animated.createAnimatedComponent(Path)
function HeartIcon({size,setFav,active,...props}: SvgProps&{setFav:any,size:number, active?:boolean}) {
    const progress = useSharedValue(0) 
    React.useEffect(()=>{
      if(active){
          progress.value = withSpring(1, {
              stiffness:300
          })
      } else {
        progress.value = withSpring(0, {
            stiffness:300
        })
      }
     }, [active])
     const fill = useAnimatedProps(()=>{
        let fill = interpolateColor(progress.value, [0,1], ["#FFFFFF", "#FE005B"]) 
        return {fill}
     })
     const setString = (n:number)=>{
        progress.value = withSpring(n, {
            stiffness:300
        })
     }
    return (
    <Svg
      width={size}
      height={size}
      onPressIn={()=>setString(.5)}
      onPressOut={()=>setFav()}
      viewBox="0 0 200 200"
      {...props}
    >
      {/* <Rect
        x={0.5}
        y={0.5}
        width={199}
        height={199}
        rx={99.5}
        stroke="#FE000F"
      /> */}
      <AnimatedPath
        d="M161.939 57.124h.001a37.973 37.973 0 0111.124 26.847 37.971 37.971 0 01-11.124 26.847h0l-7.509 7.509-54.401 54.401-54.401-54.401-7.509-7.509a37.966 37.966 0 0126.848-64.814c10.07 0 19.726 4 26.846 11.12l7.509 7.508a1 1 0 001.414 0l7.508-7.508h.001a37.961 37.961 0 0141.377-8.233 37.961 37.961 0 0112.316 8.233z"
        stroke="#FE005B"
        animatedProps={fill}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default HeartIcon;