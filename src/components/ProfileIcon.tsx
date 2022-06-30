import * as React from "react"
import Svg, {
    SvgProps,
    G,
    Rect,
    Path,
    Defs,
    LinearGradient,
    Stop,
} from "react-native-svg"
/* SVGR has dropped some elements not supported by react-native-svg: filter */

import { memo } from "react"
import { clickhaptic } from "../tools";
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
interface props {
    size: number
}
const AnimatedSvg = Animated.createAnimatedComponent(Svg);
const ProfileIcon = ({ size, ...props }: SvgProps & props) => {
    const progress = useSharedValue(0);
    const scale = useAnimatedStyle(()=>{
        return {
            transform:[{
                scale:interpolate(progress.value, [0,1], [1, .9], Extrapolate.CLAMP)
            }]
        }
    })
    const setProgress = (n:number)=>{
        progress.value = withSpring(n, {
            stiffness:300
        })
    }
    return (
        <AnimatedSvg
            width={size}
            height={size * (42 / 59)}
            onPressIn={()=>{
                setProgress(1);
                clickhaptic();
            }}
            
            onPressOut={()=>setProgress(0)}
            fill="none"
            viewBox="0 0 59 42"
            // xmlns="http://www.w3.org/2000/svg"
            {...props}
            style={[{
            },scale]}
        >
            <G >
                <Rect
                    x={6}
                    y={6}
                    width={47}
                    height={30}
                    rx={15}
                    stroke="url(#b)"
                    strokeWidth={2}
                // shapeRendering="crispEdges"
                />
            </G>
            <Path
                d="M38 30v-2a4 4 0 0 0-4-4h-8a4 4 0 0 0-4 4v2"
                stroke="url(#c)"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Path
                d="M30 20a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                stroke="url(#d)"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Defs>
                <LinearGradient
                    id="b"
                    x1={29.5}
                    y1={5}
                    x2={29.5}
                    y2={37}
                    gradientUnits="userSpaceOnUse"
                >
                    <Stop stopColor="#EF4848" />
                    <Stop offset={0} stopColor="#E3E736" stopOpacity={0.984} />
                    <Stop offset={0} stopColor="#83C789" stopOpacity={0.892} />
                    <Stop offset={0.224} stopColor="#0A9FF2" stopOpacity={0.776} />
                    <Stop offset={0.458} stopColor="#3C2CF1" />
                    <Stop offset={0.661} stopColor="#4588EC" />
                    <Stop offset={1} stopColor="#81309D" />
                </LinearGradient>
                <LinearGradient
                    id="c"
                    x1={30}
                    y1={24}
                    x2={30}
                    y2={30}
                    gradientUnits="userSpaceOnUse"
                >
                    <Stop stopColor="#080068" />
                    <Stop offset={0.49} stopColor="#17A098" stopOpacity={0.82} />
                    <Stop offset={1} stopOpacity={0} />
                </LinearGradient>
                <LinearGradient
                    id="d"
                    x1={30}
                    y1={12}
                    x2={30}
                    y2={20}
                    gradientUnits="userSpaceOnUse"
                >
                    <Stop stopColor="#080068" />
                    <Stop offset={0.49} stopColor="#17A098" stopOpacity={0.82} />
                    <Stop offset={1} stopOpacity={0} />
                </LinearGradient>
            </Defs>
        </AnimatedSvg>
    )
}

export default ProfileIcon
