import * as React from "react";
import Svg, { SvgProps, Mask, Path, G, EMaskUnits, TMaskUnits } from "react-native-svg";
import Animated, { Extrapolate, runOnUI, useAnimatedProps, useSharedValue, withRepeat, withSequence, withSpring, withTiming } from "react-native-reanimated";
import { parse, interpolatePath } from "react-native-redash"
const LeftPatch = Animated.createAnimatedComponent(Path);
const RightPatch = Animated.createAnimatedComponent(Path);
function Ayes(props: SvgProps) {
  const progress = useSharedValue(0);
  const leftAyes = [
    parse("M 0.966 18.326 S 30 -20 69 15 A 60.563 60.563 0 0 1 69.29 15.066 S 50.465 30.92 34.546 30.614 c -15.919 -0.308 -33.58 -12.288 -33.58 -12.288 z"),
    parse("M 0.966 18.326 S 31 16 69 15 A 60.563 60.563 0 0 1 69.29 15.066 s -16.29 0.934 -35.29 1.934 C 19 18 0.966 18.326 0.966 18.326 z")
  ]
  const rightAyes = [
    parse("M 92.95 18.339 S 119 -17 161 14 A 60.6 60.6 0 0 1 161.223 14.115 s -18.598 16.117 -34.557 15.995 C 110.707 29.987 92.952 18.338 92.952 18.338 z"),
    parse("M 92.95 18.339 S 121 15 161 14 A 60.6 60.6 0 0 1 161.223 14.115 s -16.223 0.885 -35.223 1.885 C 108 17.2 92.952 18.338 92.952 18.338 z")
  ]
  const startAnimation = () => {
    'worklet';
    // console.log("ok");

    progress.value = withSequence(
      withSpring(1, {
        stiffness: 90
      }),
      withSpring(0, {
        stiffness: 90
      }),
    )
  }
  React.useEffect(() => {
    // runOnUI(startAnimation)()
    // return () => {
    //   cleanup
    // };
  }, []);
  const d1 = useAnimatedProps(() => {
    const d = interpolatePath(progress.value, [0, 1], leftAyes);
    return {
      d
    }
  })
  const d2 = useAnimatedProps(() => {
    const d = interpolatePath(progress.value, [0, 1], rightAyes);
    return {
      d
    }
  })
  return (
    <Svg
      width={162}
      height={39}
      fill="none"
      onPress={() => runOnUI(startAnimation)()}
      //   xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Mask
        id="prefix__a"
        x={0}
        y={1}
        width={70}
        height={30}
      >
        <LeftPatch
          animatedProps={d1}
          fill="#fff"
        />
      </Mask>
      <G mask="url(#prefix__a)">
        <Path
          d="M.966 18.326S13.982.76 34.1 1.186a60.563 60.563 0 0135.19 13.88S50.465 30.92 34.546 30.614C18.627 30.306.966 18.326.966 18.326z"
          fill="#fff"
        />
        <Path
          d="M34.052 38.426c6.416.357 11.907-4.555 12.264-10.97.357-6.416-4.555-11.907-10.97-12.264-6.417-.357-11.907 4.555-12.264 10.97-.357 6.416 4.554 11.907 10.97 12.264z"
          fill="#1B1B1F"
        />
      </G>
      <Mask
        id="prefix__b"
        x={92}
        y={0}
        width={70}
        height={31}
      >
        <RightPatch
          animatedProps={d2}
          fill="#fff"
        />
      </Mask>
      <G mask="url(#prefix__b)">
        <Path
          d="M92.95 18.339S105.719.59 125.803.73a60.6 60.6 0 0135.42 13.385s-18.598 16.117-34.557 15.995c-15.959-.123-33.714-11.772-33.714-11.772z"
          fill="#fff"
        />
        <Path
          d="M125.042 37.225c6.527.27 12.037-4.8 12.308-11.327.271-6.527-4.8-12.037-11.327-12.308-6.526-.271-12.037 4.8-12.308 11.327-.27 6.526 4.801 12.037 11.327 12.308z"
          fill="#1B1B1F"
        />
      </G>
    </Svg>
  );
}

export { Ayes };