import { onSnapshot } from 'mobx-state-tree';
import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity, TouchableOpacityProps, Dimensions, Pressable } from 'react-native'
import { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
// import { TouchableOpacity } from 'react-native';
import Svg, { Path, Rect, SvgProps } from 'react-native-svg';
import { useStores } from '../models/rootStore';
import Animated from "react-native-reanimated";
import { TouchableWithoutFeedback } from 'react-native-gesture-handler';
import { Colors, Fonts, formatter } from '../tools';
import { DraggablePanelRef } from 'react-native-draggable-panel';
import RightArrow from './RightArrow';
interface Props {
    navigation?: any,
    payload?: any,
    paymentPanel?:React.MutableRefObject<any>,
    setEnabled:any,
    setSecondEnabled: any
}
const { width, height } = Dimensions.get("screen");

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableWithoutFeedback)
const NextStep = ({setEnabled, navigation,paymentPanel, payload ,setSecondEnabled}: Props) => {
    const { ordersStore } = useStores()
    const [total, settotal] = useState<any>(null);
    const progress = useSharedValue(0)
    useEffect(() => {
         settotal(ordersStore.total());
        let disposer = onSnapshot(ordersStore, (newSnapshot) => {
            // console.info("Got new snapshot:", newSnapshot)
            //  settotal(0)
            settotal(ordersStore.total())
            //  newSnapshot.list.forEach((e)=>{
            //    settotal(Number(e.price.substring(0, e.price.length - 1)) + total)
            //  })
        })
        return () => {
            disposer()
        };
    }, []);
    /* const animations = useAnimatedStyle(() => {
        return {
            shadowColor: "#000",
            shadowOffset: {
                width: 0,
                height: 0,
            },
            shadowOpacity: 0.30,
            shadowRadius: interpolate(progress.value, [0, 1], [2.2, 3.0], Extrapolate.CLAMP)
        }
    }) */
    
    return (
        <Animated.View
            style={[styles.nextstep]}>
            <BasketIcon style={{
                marginHorizontal: 10
            }} />
            <Text allowFontScaling={false} style={{
                flex: .95,
                fontFamily:Fonts.regular,
                fontSize:15,
                fontWeight:"700",
                color:Colors.darkBlue
            }}>{total ? formatter.format(total) : "0.00 ₽"}</Text>
             {/* <NextStepIcon onPress={() => navigation.navigate("Order2", { ...payload })} />   */}
            {total != 0  ? <NextStepIcon onPress={() => {
                setSecondEnabled(true)
                paymentPanel?.current.show()
                setEnabled(false)
            }} /> :  <Pressable style={{
                width: 140,
                height: 40,
                backgroundColor: Colors.lightgray,
                borderRadius: 40,
                paddingLeft:20,
                justifyContent: "space-around",
                alignItems: "baseline"
            }}
                
            >
                <Text allowFontScaling={false} style={{
                    fontFamily: Fonts.regular,
                    fontSize: 16,
                    fontWeight: "800",
                    color: Colors.gray,
                    textAlign: "center",
                }}>
                    Далее
                </Text>
                <RightArrow style={{
                    position:"absolute",
                    right:10,
                    top:8
                }} />
            </Pressable>}
        </Animated.View>
    )
}
const styles = StyleSheet.create({
    nextstep: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 0.10,
        shadowRadius: 2.0,
        marginVertical: 20,
        alignSelf: "center",
        width: width * .9,
        height: 50,
        borderRadius: 100,
        backgroundColor: "#fff",
        flexDirection: "row",
        alignItems: "center",
        position: "absolute",
        bottom: 30
    },
    price: {

    },
    icon: {

    }
})
function NextStepIcon(props: TouchableOpacityProps) {

    return (
        <TouchableOpacity {...props}>
            <Svg
                width={140}
                height={40}
                fill="none"
            //   xmlns="http://www.w3.org/2000/svg"ukuk
            >
                <Rect width={140} height={40} rx={20} fill="#4390E6" />
                <Path
                    d="M26.453 20.283l.242-3.699h2.966v6.248h-3.838v-.14c.396-.49.557-1.28.63-2.409zM24.71 25h6.533v2.087h2.417v-4.255h-1.318v-8.4h-7.998l-.352 5.617c-.088 1.457-.264 2.226-.981 2.783h-.718v4.255h2.417V25zm13.41-1.685c-.651 0-1.083-.322-1.083-.842 0-.49.403-.79 1.172-.85l1.37-.087v.534c0 .703-.638 1.245-1.458 1.245zm-.944 1.81c1.033 0 1.926-.44 2.293-1.136h.139V25h2.52v-5.56c0-1.757-1.282-2.782-3.531-2.782-2.205 0-3.648.981-3.765 2.563h2.33c.168-.432.607-.659 1.288-.659.718 0 1.128.33 1.128.879v.637l-1.78.103c-2.101.124-3.259.988-3.259 2.475 0 1.494 1.07 2.469 2.637 2.469zm9.764-4.168l.124-2.19h1.773V25h2.592v-8.152h-6.562l-.19 3.919c-.06 1.186-.264 2.138-1.033 2.138-.227 0-.403-.036-.498-.058V25c.117.037.41.102.798.102 2.153 0 2.864-1.655 2.996-4.145zm10.027-2.46c.864 0 1.406.563 1.45 1.515h-2.96c.067-.923.66-1.516 1.51-1.516zm1.545 4.1c-.176.477-.696.755-1.45.755-.989 0-1.597-.66-1.619-1.721v-.132h5.486v-.718c0-2.6-1.465-4.123-3.977-4.123-2.527 0-4.058 1.633-4.058 4.321 0 2.673 1.495 4.211 4.095 4.211 2.109 0 3.603-1.003 3.889-2.592h-2.366zm7.544-4.1c.865 0 1.407.563 1.45 1.515h-2.958c.066-.923.659-1.516 1.508-1.516zm1.546 4.1c-.176.477-.696.755-1.45.755-.99 0-1.597-.66-1.62-1.721v-.132h5.487v-.718c0-2.6-1.465-4.123-3.977-4.123-2.527 0-4.058 1.633-4.058 4.321 0 2.673 1.494 4.211 4.094 4.211 2.11 0 3.604-1.003 3.89-2.592h-2.366z"
                    fill="#fff"
                />
                <Path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M115.97 15.47a.75.75 0 011.06 0l4 4a.75.75 0 010 1.06l-4 4a.75.75 0 11-1.06-1.06l3.469-3.47-3.469-3.47a.75.75 0 010-1.06z"
                    fill="#fff"
                />
            </Svg>
        </TouchableOpacity>
    );
}

function BasketIcon(props: SvgProps) {
    return (
        <Svg
            width={24}
            height={24}
            fill="none"
            {...props}
        >
            <Path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M7.25 7.25v-.12a4.75 4.75 0 119.5 0v.12h1.501c.571 0 1.056.419 1.14.984l.218 1.493c.43 2.938.43 5.924 0 8.862a3.135 3.135 0 01-2.779 2.664l-.629.065c-2.793.29-5.609.29-8.402 0l-.629-.065a3.135 3.135 0 01-2.779-2.664 30.565 30.565 0 010-8.862l.219-1.493a1.151 1.151 0 011.139-.984H7.25zm3.94-3.267a3.25 3.25 0 014.06 3.147v.12h-6.5v-.12a3.25 3.25 0 012.44-3.147zM7.25 8.75V11a.75.75 0 001.5 0V8.75h6.5V11a.75.75 0 001.5 0V8.75h1.2l.175 1.194c.409 2.794.409 5.633 0 8.428a1.635 1.635 0 01-1.45 1.39l-.629.064c-2.69.28-5.402.28-8.092 0l-.63-.065a1.635 1.635 0 01-1.449-1.39 29.067 29.067 0 010-8.427L6.05 8.75h1.2z"
                fill="#13202F"
            />
        </Svg>
    );
}

export default NextStep
