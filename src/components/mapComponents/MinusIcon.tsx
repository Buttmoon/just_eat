import * as React from "react";
import { TouchableWithoutFeedback } from "react-native-gesture-handler";
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import Svg, { SvgProps, Rect, Path } from "react-native-svg";
import { togglehaptic } from "../../tools";

const AnimatedTouch = Animated.createAnimatedComponent(TouchableWithoutFeedback);
function MinusIcon({ size, ...props }: SvgProps & { size?: number }) {
  const progress0 = useSharedValue(0);
  const scale0 = useAnimatedStyle(() => { return { transform: [{ scale: interpolate(progress0.value, [0, 1], [1,.9], Extrapolate.CLAMP) }] } })
  const setProgress = (n: number) => {
    progress0.value = withSpring(n, {
        stiffness: 320
    })
    if(!n){
        togglehaptic()
    }
}
  return (
    <AnimatedTouch
      onPressIn={() => setProgress(1)}
      onPressOut={() => setProgress(0)}
      style={[props.style, scale0]}
    >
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
          d="M12.25 19.688a1.312 1.312 0 100 2.625h17.5a1.312 1.312 0 100-2.625h-17.5z"
          fill="#13202F"
        />
      </Svg>
    </AnimatedTouch>
  );
}

export default MinusIcon;