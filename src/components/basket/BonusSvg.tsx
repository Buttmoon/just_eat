import * as React from "react";
import Animated, { Extrapolate, interpolate, useAnimatedProps, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import Svg, {
    SvgProps,
    G,
    Rect,
    Defs,
    LinearGradient,
    Text,
    Stop,
    Path,
} from "react-native-svg";
import { clickhaptic, Fonts } from "../../tools";
/* SVGR has dropped some elements not supported by react-native-svg: filter */
interface Props {
    size: number,
    bonus:number
}
const AnimatedLinearGradiant = Animated.createAnimatedComponent(LinearGradient);
const AnimatedSvg = Animated.createAnimatedComponent(Svg);
function BonusSvg({ size,bonus, ...props }: SvgProps & Props) {
    const progress = useSharedValue(0);
    const y1 = useAnimatedProps(() => {
        let y1 = interpolate(progress.value, [0, 1], [16, 50], Extrapolate.CLAMP);
        return {
            y1
        }
    })
    const scale = useAnimatedStyle(() => {
        return {
            transform: [{
                scale: interpolate(progress.value, [0, 1], [1, .96], Extrapolate.CLAMP)
            }]
        }
    })
    const setProgress = (n: number) => {
        progress.value = withSpring(n, {
            stiffness: 300
        })
    }
    return (
        <AnimatedSvg
            width={size * (68/38)}
            height={size}
            onPressIn={() => {
                setProgress(1);
                clickhaptic()
            }}
            style={[{
                flex:.25,
                alignSelf:"center"
            }, scale]}
            onPressOut={() => setProgress(0)}
            viewBox="0 0 68 38"
            fill="none"
            //   xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <G>
                <Path
                    d="M6 19c0-7.18 5.82-13 13-13h30c7.18 0 13 5.82 13 13s-5.82 13-13 13H19c-7.18 0-13-5.82-13-13z"
                    fill="url(#prefix__paint0_linear_641_207)"
                />
                 <Text  x={31} y={23} stroke={"#fff"} fontWeight={700} fontSize={String(bonus).length > 3 ? 12 : 14} fontFamily={Fonts.bold} strokeWidth={.1} fill={"#fff"}   >
                     {bonus}
                </Text>
            </G>
            <Path
                d="M14.333 16.875h13.334M14.333 22.125h13.334M19.333 11.625l-1.666 15.75M24.333 11.625l-1.666 15.75"
                stroke="#fff"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Defs>
                <AnimatedLinearGradiant
                    id="prefix__paint0_linear_641_207"
                    x1={6}
                    // y1={32}
                    animatedProps={y1}
                    x2={62}
                    y2={32}
                    gradientUnits="userSpaceOnUse"
                >
                    <Stop stopColor="#65D7E1" />
                    <Stop offset={0.297} stopColor="#6869F2" />
                    <Stop offset={0.833} stopColor="#DA62CA" />
                    <Stop offset={1} stopColor="#E58D7F" />
                </AnimatedLinearGradiant>
            </Defs>
        </AnimatedSvg>
    );
}

export default BonusSvg;