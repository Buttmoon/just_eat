import React, { useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity, TouchableOpacityProps, Dimensions } from 'react-native'
import Animated, { Extrapolate, interpolate, interpolateColor, useAnimatedStyle } from 'react-native-reanimated'
import Svg, { Path } from 'react-native-svg'
import { Colors, Fonts, Shadows } from '../tools'

interface Props {
    orderid: string,
    showOrderId?: boolean,
    nav: any,
    setOpenDelete: React.Dispatch<React.SetStateAction<boolean>>,
    scrolly?: Animated.SharedValue<number>;
    close?: () => void
}

const Stop = (props: TouchableOpacityProps) => (
    <TouchableOpacity {...props}>
        <Svg style={{
            flex: 1,
            marginHorizontal: 10
        }} width="24" height="24" viewBox="0 0 24 24" fill="none" >
            <Path fill-rule="evenodd" clip-rule="evenodd" d="M16.0658 8.99479C16.3586 8.7019 16.3586 8.22703 16.0658 7.93413C15.7729 7.64124 15.298 7.64124 15.0051 7.93413L11.9999 10.9393L8.99469 7.93414C8.70179 7.64125 8.22692 7.64125 7.93403 7.93414C7.64113 8.22703 7.64113 8.70191 7.93403 8.9948L10.9392 12L7.93403 15.0052C7.64113 15.2981 7.64113 15.773 7.93403 16.0659C8.22692 16.3588 8.70179 16.3588 8.99469 16.0659L11.9999 13.0607L15.0051 16.0659C15.298 16.3588 15.7729 16.3588 16.0658 16.0659C16.3586 15.773 16.3586 15.2981 16.0658 15.0052L13.0605 12L16.0658 8.99479Z" fill="black" />
        </Svg>
    </TouchableOpacity>
)
const Stop2 = (props: TouchableOpacityProps) => (
    <TouchableOpacity {...props}>
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" >
            <Path fill-rule="evenodd" clip-rule="evenodd" d="M16.0658 8.99479C16.3586 8.7019 16.3586 8.22703 16.0658 7.93413C15.7729 7.64124 15.298 7.64124 15.0051 7.93413L11.9999 10.9393L8.99469 7.93414C8.70179 7.64125 8.22692 7.64125 7.93403 7.93414C7.64113 8.22703 7.64113 8.70191 7.93403 8.9948L10.9392 12L7.93403 15.0052C7.64113 15.2981 7.64113 15.773 7.93403 16.0659C8.22692 16.3588 8.70179 16.3588 8.99469 16.0659L11.9999 13.0607L15.0051 16.0659C15.298 16.3588 15.7729 16.3588 16.0658 16.0659C16.3586 15.773 16.3586 15.2981 16.0658 15.0052L13.0605 12L16.0658 8.99479Z" fill="black" />
        </Svg>
    </TouchableOpacity>
)
const Reset = (props: TouchableOpacityProps) => (
    <TouchableOpacity {...props}>
        <Svg style={{
            flex: 1,
            marginHorizontal: 10
        }}
            width="24" height="24" viewBox="0 0 24 24" fill="none">
            <Path d="M10 2.25C9.58579 2.25 9.25 2.58579 9.25 3V3.75H5C4.58579 3.75 4.25 4.08579 4.25 4.5C4.25 4.91421 4.58579 5.25 5 5.25H19C19.4142 5.25 19.75 4.91421 19.75 4.5C19.75 4.08579 19.4142 3.75 19 3.75H14.75V3C14.75 2.58579 14.4142 2.25 14 2.25H10Z" fill="#13202F" />
            <Path d="M13.0607 15L14.5303 16.4697C14.8232 16.7626 14.8232 17.2374 14.5303 17.5303C14.2374 17.8232 13.7626 17.8232 13.4697 17.5303L12 16.0607L10.5303 17.5303C10.2374 17.8232 9.76257 17.8232 9.46968 17.5303C9.17678 17.2374 9.17678 16.7626 9.46968 16.4697L10.9393 15L9.46967 13.5303C9.17678 13.2374 9.17678 12.7626 9.46967 12.4697C9.76256 12.1768 10.2374 12.1768 10.5303 12.4697L12 13.9393L13.4697 12.4697C13.7626 12.1768 14.2374 12.1768 14.5303 12.4697C14.8232 12.7626 14.8232 13.2374 14.5303 13.5303L13.0607 15Z" fill="#13202F" />
            <Path fill-rule="evenodd" clip-rule="evenodd" d="M5.99142 7.91718C6.03363 7.53735 6.35468 7.25 6.73684 7.25H17.2632C17.6453 7.25 17.9664 7.53735 18.0086 7.91718L18.2087 9.71852C18.5715 12.9838 18.5715 16.2793 18.2087 19.5446L18.189 19.722C18.045 21.0181 17.0404 22.0517 15.7489 22.2325C13.2618 22.5807 10.7382 22.5807 8.25108 22.2325C6.95954 22.0517 5.955 21.0181 5.81098 19.722L5.79128 19.5446C5.42846 16.2793 5.42846 12.9838 5.79128 9.71852L5.99142 7.91718ZM7.40812 8.75L7.2821 9.88417C6.93152 13.0394 6.93152 16.2238 7.2821 19.379L7.3018 19.5563C7.37011 20.171 7.84652 20.6612 8.45905 20.747C10.8082 21.0758 13.1918 21.0758 15.5409 20.747C16.1535 20.6612 16.6299 20.171 16.6982 19.5563L16.7179 19.379C17.0685 16.2238 17.0685 13.0394 16.7179 9.88417L16.5919 8.75H7.40812Z" fill="#13202F" />
        </Svg>
    </TouchableOpacity>
)
const HeaderOrderFollow = ({ scrolly, orderid, showOrderId, close, ...props }: Props) => {
    // const backgroundStyle = scrolly ?  useAnimatedStyle(()=>{
    //     return {
    //         backgroundColor:interpolateColor(scrolly.value,[0,200], [Colors.white, "#ffffffff"]),
    //         // shadowOpacity:interpolate(scrolly.value, [0,200], [0,.1], Extrapolate.CLAMP),
    //     }
    // }) : {};
    return (
        <Animated.View style={styles.header}>
            <View style={styles.headerup}>
                <Stop2 style={{
                    // backgroundColor:"#ccc",
                    position: "absolute",
                    left: 10,
                    justifyContent: "center",
                    alignItems: "center",
                    width: 30,
                    height: 30,
                    zIndex:99,
                    marginHorizontal: 10
                }} onPress={close} />
                <View style={{
                    flex: 1
                }}>
                    <Text allowFontScaling={false} style={styles.headertxt}>Мой заказ</Text>
                    {showOrderId && <Text allowFontScaling={false} style={styles.headertxt2}>{orderid}</Text>}
                </View>
                {/* <Reset  onPress={()=>props.setOpenDelete(true)}/> */}
            </View>
            <View style={styles.headerdown}>
            </View>
        </Animated.View>
    )
}
const styles = StyleSheet.create({
    header: {
        width: Dimensions.get("screen").width,
        // height:75,
        // paddingVertical:30,
        paddingTop: 60,
        // paddingTop:60,
        flexDirection: "column",
        justifyContent: "center",
        ...Shadows.light,
        backgroundColor: "#fff"
        // shadowOpacity:.1,
        // marginBottom:10,
    },
    headerup: {
        width: Dimensions.get("screen").width * .95,
        alignSelf: "center",
        height: 24,
        flexDirection: "row",
        alignItems: "flex-start",
    },
    headerdown: {
        width: Dimensions.get("screen").width,
        justifyContent: "center",
        alignItems: "center",
        marginVertical: 5
    },
    orderid: {
        fontFamily: "SF Pro Display",
        fontSize: 13,
        fontWeight: "300",
        color: Colors.gray
    },
    headertxt2: {
        fontFamily: Fonts.regular,
        fontSize: 15,
        fontWeight: "400",
        color: Colors.gray,
        // flex:3,
        textAlign: "center",
    },
    headertxt: {
        fontFamily: "SF Pro Display",
        fontSize: 21,
        fontWeight: "bold",
        color: Colors.darkBlue,
        // flex:3,
        textAlign: "center"
    }
})
export default HeaderOrderFollow
