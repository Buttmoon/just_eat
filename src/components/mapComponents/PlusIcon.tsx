import * as React from "react";
import { TouchableWithoutFeedback } from "react-native";
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import Svg, { SvgProps, Rect, Path } from "react-native-svg";
import { togglehaptic } from "../../tools";
const AnimatedTouch = Animated.createAnimatedComponent(TouchableWithoutFeedback);
function PlusIcon({ size, color, ...props }: SvgProps & { color?:string,size?: number }) {
  const progress0 = useSharedValue(0);
  const scale0 = useAnimatedStyle(() => {
    return {
      transform: [{
        scale: interpolate(progress0.value, [0, 1], [1, .9], Extrapolate.CLAMP)
      }]
    }
  })
  const setProgress = (n: number) => {
    progress0.value = withSpring(n, {
      stiffness: 320
    })
    if (!n) {
      togglehaptic()
    }
  }
  return (
    <AnimatedTouch 
      onPressIn={() => setProgress(1)}
      onPressOut={() => setProgress(0)}
      style={[props.style, scale0]}>
      <Svg
        width={size || 42}
        height={size || 42}
        viewBox="0 0 42 42"
        fill="none"
      >
        <Rect width={42} height={42} rx={21} fill="#fff" />
        <Path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M22.313 12.25a1.312 1.312 0 10-2.625 0v7.438H12.25a1.312 1.312 0 100 2.625h7.438v7.437a1.312 1.312 0 102.625 0v-7.438h7.437a1.312 1.312 0 100-2.625h-7.438V12.25z"
          fill={color || "#13202F"}
        />
      </Svg>
    </AnimatedTouch>
  );
}

export default PlusIcon;