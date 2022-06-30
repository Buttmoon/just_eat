import * as React from "react";
import { TouchableWithoutFeedback } from "react-native-gesture-handler";
import Animated, { Extrapolate, interpolate, useAnimatedProps, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import Svg, { SvgProps, Rect, Path, G } from "react-native-svg";
import { togglehaptic } from "../../tools";
const AnimatedTouch = Animated.createAnimatedComponent(TouchableWithoutFeedback);
function LocationIcon({ size, ...props }: SvgProps & { size?: number }) {
    const progress0 = useSharedValue(0);
    const scale0 = useAnimatedStyle(() => { 
        return { 
            transform:[{
                scale: interpolate(progress0.value, [0, 1], [1,.9], Extrapolate.CLAMP)
            }] 
        } 
    })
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
        style={[props.style, scale0]}>
        <Svg
            width={size || 42}
            height={size || 42}
            viewBox="0 0 42 42"
            fill="none"
            // animatedProps={scale0}
        >
            <Rect  width={42} height={42} rx={21} fill="#fff" />
            <Path
                d="M21.957 11.25a1.41 1.41 0 00-1.238-.75 1.357 1.357 0 00-1.244.74l-.192.38a98.89 98.89 0 00-6.982 17.987c-.185.663.164 1.215.58 1.48a1.37 1.37 0 001.507-.01l5.402-3.613c.67-.448 1.62-.442 2.321.036l5.515 3.755a1.372 1.372 0 001.505.039c.431-.268.76-.831.558-1.49a104.792 104.792 0 00-7.53-18.17l-.202-.385z"
                fill="#13202F"
            />
        </Svg>
        </AnimatedTouch>
    );
}

export default LocationIcon;