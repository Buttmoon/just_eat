import * as React from "react";
import { Dimensions } from "react-native";
import { Marker } from "react-native-maps";
import Animated, { Extrapolate, interpolate, useAnimatedProps, useAnimatedStyle } from "react-native-reanimated";
import Svg, { SvgProps, Path, Mask, G, EMaskUnits, Circle } from "react-native-svg";


interface Props {
    size: number,
    cords?: {
        latitude: number;
        longitude: number;
    },
    progress?: any
}
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const Animatedpath = Animated.createAnimatedComponent(Path)
const AnimatedSVG = Animated.createAnimatedComponent(Svg);
const { width, height} = Dimensions.get("screen");
function LocationPin({ progress, size, cords, ...props }: SvgProps & Props) {
    const path0 = useAnimatedProps(() => {
        let path = `M121.522 ${interpolate(progress.value, [0,1], [120, 144.5], Extrapolate.CLAMP)}c8.06.542 14.957-6.91 15.406-16.643.449-9.733-5.722-18.062-13.782-18.604-8.06-.542-14.957 6.91-15.406 16.643-.448 9.733 5.722 18.062 13.782 18.604z`
        return { d: path, };
    })
    const radius = useAnimatedProps(()=>{
        let r = interpolate(progress.value, [0,1], [12,18], Extrapolate.CLAMP) 
        return {
            r
        }
    })
    const path1 = useAnimatedProps(() => {
        let path = `M235.828 ${interpolate(progress.value, [0,1], [120, 144.5], Extrapolate.CLAMP)}c8.199.411 15.122-7.282 15.462-17.184.34-9.901-6.03-18.26-14.229-18.671-8.199-.411-15.122 7.282-15.462 17.183-.341 9.901 6.03 18.261 14.229 18.672z`
        return { d: path, };
    })
    const styles = useAnimatedStyle(()=>{
        return {
            alignSelf: "center",
            position: "absolute",
            top:interpolate(progress.value, [0,1], [(height * .5)-60, (height * .5)-70], Extrapolate.CLAMP),
            zIndex: 99,
            shadowColor: "#909e6a",
            shadowOffset: {
                width: 0,
                height: interpolate(progress.value, [0,1], [50, 47], Extrapolate.CLAMP),
            },
            shadowOpacity: interpolate(progress.value, [0,1], [.4, .5], Extrapolate.CLAMP),
            shadowRadius: interpolate(progress.value, [0,1], [10, 15], Extrapolate.CLAMP),
            elevation: 20,
        }
    })
 
    return (
        /*         <Marker style={{
                    width: size,
                    height: size
                }} coordinate={cords}> */
        <AnimatedSVG
            width={size}
            height={size}
            viewBox="0 0 362 508"
            fill="none"
             style={styles}
        >
            <Path
                d="M181 388L75.663 162.194C40.406 86.616 95.577 0 178.975 0a1553256988.219 1553256988.219 0 004.05 0c83.398 0 138.569 86.616 103.312 162.194L181 388z"
                fill="#13202F"
            />
            <AnimatedCircle x={131} y={440} cx="50" cy="50" animatedProps={radius} fill="#dbf59599" />
            <Mask
                id="prefix__a"
                maskUnits={"userSpaceOnUse" as any}
                x={79}
                y={87}
                width={87}
                height={46}
            >
                <Path
                    d="M79.957 114.011s16.352-26.647 41.626-26.003c16.219 1.14 31.711 8.52 44.206 21.059 0 0-23.648 24.05-43.647 23.584-19.998-.466-42.185-18.64-42.185-18.64z"
                    fill="#fff"
                />
            </Mask>
            <G mask="url(#prefix__a)">
                <Path
                    d="M79.957 114.011s16.352-26.647 41.626-26.003c16.219 1.14 31.711 8.52 44.206 21.059 0 0-23.648 24.05-43.647 23.584-19.998-.466-42.185-18.64-42.185-18.64z"
                    fill="#fff"
                />
                <Animatedpath animatedProps={path0}  fill="#1B1B1F"/>
                {/* <Path //left aye boll
                    d="M121.522 144.504c8.06.542 14.957-6.91 15.406-16.643.449-9.733-5.722-18.062-13.782-18.604-8.06-.542-14.957 6.91-15.406 16.643-.448 9.733 5.722 18.062 13.782 18.604z"
                    fill="#1B1B1F"
                /> */}
            </G>
            <Mask
                id="prefix__b"
                maskUnits={"userSpaceOnUse" as any}
                x={195}
                y={87}
                width={87}
                height={45}
            >
                <Path
                    d="M195.513 114.031s16.04-26.924 41.27-26.712c16.247.856 31.841 7.972 44.496 20.306 0 0-23.364 24.451-43.412 24.265-20.048-.187-42.354-17.859-42.354-17.859z"
                    fill="#fff"
                />
            </Mask>
            <G mask="url(#prefix__b)">
                <Path
                    d="M195.513 114.031s16.04-26.924 41.27-26.712c16.247.856 31.841 7.972 44.496 20.306 0 0-23.364 24.451-43.412 24.265-20.048-.187-42.354-17.859-42.354-17.859z"
                    fill="#fff"
                />
                <Animatedpath animatedProps={path1}  fill="#1B1B1F"/>
               {/*  <Path //right aye boll
                    d="M235.828 144.5c8.199.411 15.122-7.282 15.462-17.184.34-9.901-6.03-18.26-14.229-18.671-8.199-.411-15.122 7.282-15.462 17.183-.341 9.901 6.03 18.261 14.229 18.672z"
                    fill="#1B1B1F"
                /> */}
            </G>
        </AnimatedSVG>
        /* </Marker> */
    );
}

export default LocationPin;