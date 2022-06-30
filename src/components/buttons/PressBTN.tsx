import * as React from "react";
import { Dimensions } from "react-native";
import Animated, { Extrapolate, interpolate, interpolateColor, interpolateColors, useAnimatedProps, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { interpolatePath, parse } from "react-native-redash";
import Svg, { SvgProps, Rect, Text, Path } from "react-native-svg";
const { width, height } = Dimensions.get("screen")
const AnimatedPath = Animated.createAnimatedComponent(Path)
const AnimatedSvg = Animated.createAnimatedComponent(Svg)
const AnimatedText = Animated.createAnimatedComponent(Text)
function PressBtn({progress0, setProgress0, ...props}: SvgProps&{progress0?:any, setProgress0?:any}) {
    const progress = useSharedValue(0)
    let paths = [
        parse('M0 48.052c0-24.94 20.69-45.31 45.629-44.93C73.598 3.546 109.196 3.6 136.75 2c53.678-3.119 82.982 0 136.75 0s83.072-3.119 136.75 0c27.554 1.6 63.152 1.547 91.121 1.121C526.309 2.741 547 23.111 547 48.052c0 24.902-20.628 45.254-45.527 44.897-27.982-.4-63.632-.453-91.223 1.051-53.645 2.924-83.025 0-136.75 0-53.725 0-83.105 2.924-136.75 0-27.591-1.504-63.241-1.452-91.223-1.05C20.627 93.305 0 72.953 0 48.051z'),
        parse('M0 62.052c0-24.94 20.69-45.31 45.629-44.93 27.969.425 63.567.479 91.121-1.122 53.678-3.119 82.982-16 136.75-16s83.072 12.881 136.75 16c27.554 1.6 63.152 1.547 91.121 1.121C526.309 16.741 547 37.111 547 62.052c0 24.902-20.628 45.254-45.527 44.897-27.982-.401-63.632-.453-91.223 1.051-53.645 2.925-83.025 15-136.75 15-53.725 0-83.105-12.075-136.75-15-27.591-1.504-63.241-1.452-91.223-1.051C20.627 107.306 0 86.954 0 62.052z')
    ]
    const d = useAnimatedProps(() => {
        let d = interpolatePath(progress.value, [0, 1], paths, Extrapolate.CLAMP);
        return {
            d
        }
    })
    // const fill = useAnimatedProps(() => {
    //     let fill = interpolateColors(progress0.value, {
    //         inputRange:[0,1],
    //         outputColorRange:["#13202F", "#477D2D"]
    //     }) 
    //     return {
    //         fill
    //     }
    // })
    const y = useAnimatedProps(() => {
        let y = interpolate(progress.value, [0, 1], [62,76], Extrapolate.CLAMP);
        return {
            y
        }
    })
    const styles = useAnimatedStyle(() => {
        return {
            bottom: interpolate(progress.value, [0, 1], [50, 55], Extrapolate.CLAMP),
        }
    })
    return (
        <AnimatedSvg
            onPressIn={() => {
                progress.value = withSpring(1, {
                    velocity: 10
                })
            }}
            style={[{
                alignSelf: "center",
                zIndex: 99,
                position: "absolute",
            }, styles]}
            onPressOut={() => { 
                progress.value = withSpring(0);
                setProgress0(1)
            }}
            width={width * .6}
            height={((width * .6) * 92 / 547) + 20}
            viewBox="0 0 547 123"
            fill="none"
            {...props}
        >

            <AnimatedPath
                animatedProps={d}
                fill={["#13202F", "#477D2D"][progress0.value]}
            />
            <AnimatedText x={55} animatedProps={y} fill={"#fff"} fontWeight={500} fontSize={48} >
                Подтвердить адрес
            </AnimatedText>
        </AnimatedSvg>
    );
}

export default PressBtn;