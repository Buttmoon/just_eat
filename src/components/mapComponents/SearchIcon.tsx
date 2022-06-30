import * as React from "react";
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import Svg, { SvgProps, Path } from "react-native-svg";
import styled from "styled-components/native";
// const AnimatedSvg = Animated.createAnimatedComponent(Svg);
function SearchIcon({ size, ...props }: SvgProps & { size?: number }) {
    const progress0 = useSharedValue(0);
    const scale0 = useAnimatedStyle(() => { return { transform: [{ scale: interpolate(progress0.value, [0, 1], [], Extrapolate.CLAMP) }] } })
    const setProgress = (n: number) => {
        progress0.value = withSpring(n, {
            stiffness: 120
        })
    }
    return (
        <Svg
            onPressIn={() => setProgress(1)}
            onPressOut={() => setProgress(0)}
            width={size || 25}
            height={size || 25}
            viewBox="0 0 24 25"
            fill="none"
            {...props}
        >
            <Path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M11.137 16.074a4.437 4.437 0 100-8.874 4.437 4.437 0 000 8.874zm0 1.7a6.137 6.137 0 100-12.274 6.137 6.137 0 000 12.274z"
                fill="#13202F"
            />
            <Path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M14.92 15.42a.85.85 0 000 1.202l2.48 2.48a.85.85 0 101.201-1.203l-2.48-2.48a.85.85 0 00-1.202 0z"
                fill="#13202F"
            />
        </Svg>
    );
}

export default SearchIcon;