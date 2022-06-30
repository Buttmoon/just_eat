import * as React from "react";
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import Svg, { SvgProps, Path } from "react-native-svg";
// const AnimatedSvg = Animated.createAnimatedComponent(Svg);

function CloseIcon({ size, ...props }: SvgProps & { size?: number }) {
    // const progress0 = useSharedValue(0);
    // const scale0 = useAnimatedStyle(() => { return { transform: [{ scale: interpolate(progress0.value, [0, 1], [], Extrapolate.CLAMP) }] } })
    // const setProgress = (n: number) => {
    //     progress0.value = withSpring(n, {
    //         stiffness: 120
    //     })
    // }
    return (
        <Svg
            // onPressIn={() => setProgress(1)}
            // onPressOut={() => setProgress(0)}
            width={size || 24}
            height={size ? size * 25 / 24 : 25}
            viewBox="0 0 24 25"
            fill="none"
            {...props}
            // style={[props.style, scale0]}
        >
            <Path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M16.066 9.495a.75.75 0 00-1.06-1.061L12 11.439 8.995 8.434a.75.75 0 00-1.061 1.06l3.005 3.006-3.005 3.005a.75.75 0 001.06 1.06L12 13.562l3.005 3.005a.75.75 0 001.06-1.06L13.06 12.5l3.006-3.005z"
                fill="#13202F"
            />
        </Svg>
    );
}

export default CloseIcon;