import React, { useEffect, useRef, useState } from 'react'
import Animated, { interpolateColor, useAnimatedStyle, withSpring } from "react-native-reanimated";
import { View, Text, Animated as AnimatedRN, GestureResponderEvent, NativeSyntheticEvent, NativeScrollEvent, Dimensions, StyleSheet, TextInput, KeyboardAvoidingView, Keyboard } from 'react-native'
import { useAnimatedRef, useSharedValue } from 'react-native-reanimated';
import CloseIcon from '../mapComponents/closeIcon';
import { Colors, Fonts, Shadows } from '../../tools';
import PaymentsOptions from '../paymentsOptions';
import PaymentsOptionsNew from '../paymentsOptionsNew';
import { ReactNativeDraggablePanelRef } from 'react-native-draggable-panel/dist/DraggablePanel';
import NextStep from '../nextStep';
import NextStepNew from '../nextStepNew';
import RightIcon from './rightCode';
import WrongIcon from './wrongCode';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useStores } from '../../models/rootStore';

type Props = {
    nav?: any,
    payload?: any,
    draggerRef?: React.RefObject<ReactNativeDraggablePanelRef>,
    setEnabled?: React.Dispatch<React.SetStateAction<boolean>>,
    // setSecondEnabled?: any
}
const { height, width } = Dimensions.get("screen");
const AnimtedInput = Animated.createAnimatedComponent(TextInput);

const Paymenpanel = ({ payload, setEnabled, draggerRef, nav, ...props }: Props) => {
    const _pageY = useSharedValue(0);
    const _locationY = useSharedValue(0);
    const _scrollY = useSharedValue(0);
    const _scrollStartY = useSharedValue(0);
    const scroller = useAnimatedRef<any>()
    const [promoCode, setPromoCode] = useState("");
    const [codepromocheck, setcodepromocheck] = useState(0);
    const [Options, setOptions] = useState([false, true]);
    const paymentOptions = useRef<any>()
    const [promo, setpromo] = useState(0);
    const progressCOLOR = useSharedValue(0);
    const {usersStore} = useStores();

    const stylePromo = useAnimatedStyle(() => {
        return {
            color: interpolateColor(progressCOLOR.value, [0, 1, 2], [Colors.darkBlue, Colors.darkBlue, Colors.darkBlue]),
        }
    })
    const calculatePromo = (value: string) => {
        return new Promise((resolve, reject) => {
            if (value === "PIMSTEA_0909") {
                // console.log(value);
                progressCOLOR.value = withSpring(2)
                setcodepromocheck(2)
                resolve(1)
            } else {
                resolve(0)
                progressCOLOR.value = withSpring(1)
                setcodepromocheck(1)
            }

        })
    }
    const scrollStart = (ev: GestureResponderEvent) => {
        ev.preventDefault()
        const { locationY, pageY } = ev.nativeEvent;
        _pageY.value = pageY
        _locationY.value = locationY
    }
    useEffect(() => {

        if (setEnabled) {
            setEnabled(true)
            // console.log("open");
        }
        // draggerRef?.current?.animatedValue.addListener((value)=>{
        //     console.log(value.value);
        // })

        // console.log("open");
        return () => {
            if (setEnabled) {
                setEnabled(false)
                // console.log("close");
            }
            // //  if(Keyboard?.listenerCount){
            // // if (Keyboard?.listenerCount("keyboardWillHide") > 0) {
            // Keyboard.removeAllListeners("keyboardWillHide")
            // // }
            // // if (Keyboard?.listenerCount("keyboardWillShow") > 0) {
            // Keyboard.removeAllListeners("keyboardWillShow")
            // // }
            // // }
        }
    }, [])

    // const scroll = useSharedValue(0);
    //         useDerivedValue(() => { scrollTo(scroller, 0,scroll.value, true); });
    const onscroll = (ev: NativeSyntheticEvent<NativeScrollEvent>) => {
        ev.preventDefault();
        let { y } = ev.nativeEvent.contentOffset;
        let k = (height - ev.nativeEvent.layoutMeasurement.height) / 1.04;
        _scrollY.value = y;
        // if (y >= k) {
        //     // console.log(k, y);
        //     scroller.current.scrollTo({y:80})
        // }
    }
    const onscrollStart = (ev: NativeSyntheticEvent<NativeScrollEvent>) => {
        ev.preventDefault();
        let { y } = ev.nativeEvent.contentOffset;
        _scrollStartY.value = y;
    }
    // const onTouch = (ev:any)=>{
    //     console.log("panResponder:", ev);
    // }
    const scrollhandler = (ev: GestureResponderEvent) => {
        ev.preventDefault()
        const { locationY, pageY } = ev.nativeEvent;
        // scrollY.value = y
        let y = (1 - (((pageY * 1.08) - (height / 8) - (_pageY.value - 100) / 2) / height))
        // let y = -locationY/height;
        if (y < 1) {
            if (pageY > _pageY.value && _scrollY.value == 0) {
                // console.log(locationY, pageY, _scrollY.value, _scrollStartY.value);
                // AnimatedRN.spring(draggerRef.current?.animatedValue as AnimatedRN.Value, {
                //     toValue:y,
                //     bounciness:200,
                //     useNativeDriver:true,
                //     speed:5
                // }).start()
                draggerRef?.current?.animatedValue.setValue(y)
            }
        }
    }
    const scrollhandlerEnd = (ev: GestureResponderEvent) => {
        ev.preventDefault()
        const { locationY, pageY } = ev.nativeEvent;
        let y = (1 - (((pageY * 1.3) - (height / 3) - (_pageY.value) / 2) / height))
        if (y < 0.66) {
            // console.log("ok");

            if (_scrollY.value == 0) AnimatedRN.timing(draggerRef?.current?.animatedValue as AnimatedRN.Value, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true
            }).start()
            // console.log(y);
            draggerRef?.current?.hide()
        }
        if (y > 1) {
            AnimatedRN.spring(draggerRef?.current?.animatedValue as AnimatedRN.Value, {
                toValue: 1,
                bounciness: 200,
                useNativeDriver: true,
                speed: 5
            }).start()
        }
        // else {
        //     AnimatedRN.spring(draggerRef?.current?.animatedValue as AnimatedRN.Value, {
        //         toValue: 1,
        //         bounciness: 200,
        //         useNativeDriver: true,
        //         speed: 5
        //     }).start()
        // }
    }

    return (
        <>
            <Animated.ScrollView
                scrollEventThrottle={16}
                contentInsetAdjustmentBehavior={"automatic"}
                automaticallyAdjustContentInsets
                style={styles.wrapper}
                onScroll={onscroll}
                ref={scroller}
                onScrollBeginDrag={onscrollStart}
                // canCancelContentTouches={true}
                onTouchStart={scrollStart}
                showsVerticalScrollIndicator={false}
                onTouchMove={scrollhandler}
                onTouchEnd={scrollhandlerEnd}
                stickyHeaderIndices={[0]}
                bounces={false}
                // scrollToOverflowEnabled={true}
                // overScrollMode="never"
                contentContainerStyle={styles.content}>
                {/* 
                    // payment panel header
                    */}
                <Animated.View
                    style={{
                        width: width,
                        height: 57,
                        position: "relative",
                        flexDirection: "row",
                        // alignItems: "center",
                        // justifyContent: "space-around",
                        backgroundColor: "#fff",
                        ...Shadows.light,
                        paddingTop:7
                        // justifyContent: "center",
                        // alignItems: "center"
                    }}>
                    <Animated.View
                        onTouchEnd={() => {
                            draggerRef?.current?.hide()
                        }}
                        style={{
                            width: 35,
                            height: 35,
                            position: "absolute",
                            top: 10,
                            zIndex: 99,
                        }}>
                        <CloseIcon />
                    </Animated.View>
                    <Text allowFontScaling={false} style={{
                        width: width - 32,
                        fontFamily: Fonts.regular,
                        fontSize: 21,
                        paddingVertical: 10,
                        fontWeight: "700",
                        textAlign: "center",
                        // backgroundColor:"#ccc",
                    }}>
                        Способ оплаты
                    </Text>
                </Animated.View>
                <PaymentsOptionsNew setOptions={setOptions} Options={Options} />
                <View style={styles.promoCode}>
                    <Text allowFontScaling={false} style={styles.promoTitle}>
                        Промокод
                    </Text>
                    <Animated.View style={{
                        position: "relative"
                    }}>
                        <AnimtedInput
                            placeholderTextColor={Colors.gray}
                            style={[styles.input2, stylePromo]}
                            onFocus={() => {
                                AnimatedRN.spring(draggerRef?.current?.animatedValue as AnimatedRN.Value, {
                                    toValue: .93,
                                    bounciness: 200,
                                    useNativeDriver: true,
                                    speed: 5
                                }).start()
                            }}
                            returnKeyType="done"
                            onEndEditing={(ev) => {
                                ev.preventDefault()
                                AnimatedRN.spring(draggerRef?.current?.animatedValue as AnimatedRN.Value, {
                                    toValue: .63,
                                    bounciness: 200,
                                    useNativeDriver: true,
                                    speed: 5
                                }).start()
                                calculatePromo(ev.nativeEvent.text).then((v: any) => {
                                    setpromo(Number(v))
                                })
                            }}
                            enablesReturnKeyAutomatically
                            onChange={(d) => {
                                setPromoCode(d.nativeEvent.text)
                                if (d.nativeEvent.text == "") {
                                    progressCOLOR.value = withSpring(0)
                                    setcodepromocheck(0)
                                }
                            }}
                            placeholder={"Введите промокод"} value={promoCode} />
                        {codepromocheck == 2 && <RightIcon style={{
                            position: "absolute",
                            right: 12,
                            top: 17
                        }} />}
                        {codepromocheck == 1 && <WrongIcon onPress={() => {
                            setPromoCode("")
                            setcodepromocheck(0)
                        }} style={{
                            position: "absolute",
                            right: 12,
                            top: 17
                        }} />}
                    </Animated.View>
                    <Animated.View style={{
                        width: "100%",
                        height: 30,
                        paddingLeft: 5,
                        // backgroundColor: "#ccc",
                        justifyContent: "center"
                    }}>
                        {codepromocheck == 1 && <Text allowFontScaling={false} style={{
                            color: Colors.scarletRed,
                            fontFamily: Fonts.regular,
                            fontSize: 14,
                            fontWeight: "700"
                        }}>
                            Введен недействительный промокод
                        </Text>}
                        {codepromocheck == 2 && <Text allowFontScaling={false} style={{
                            color: Colors.green,
                            fontFamily: Fonts.regular,
                            fontSize: 14,
                            fontWeight: "700",
                        }}>
                            Скидка {promo}%
                        </Text>}
                    </Animated.View>
                </View>
            </Animated.ScrollView>
            <NextStepNew paymentPanel={draggerRef} navigation={nav} setEnabled={setEnabled} payload={{ payload, methods: Options, promo: promo, promocode:promoCode }} />
        </>
    )
}
const styles = StyleSheet.create({
    wrapper: {
        ...StyleSheet.absoluteFillObject,
        paddingTop: 15,
        position: "relative",
        overflow: "hidden",
        // backgroundColor:"#ccc",
        borderRadius: 24
    },
    content: {
        flexDirection: "column",
        flex: 1,
        position: "absolute",
        top: 0,
        width: width,
        paddingBottom: 50,
        paddingHorizontal: 16
        // backgroundColor: "#ccc",
        // minHeight: height
    },
    promoTitle: {
        fontFamily: Fonts.regular,
        fontWeight: "700",
        fontSize: 15,
        marginHorizontal: 3,
        marginVertical: 5,
        paddingLeft: 5,

    },
    promoCode: {
        width: "100%",
        height: 126,
        justifyContent: "center",
        // paddingHorizontal:16
        //    alignItems:"center"
    },
    input2: {
        width: "100%",
        height: 50,
        borderRadius: 100,
        backgroundColor: "#F1F6FA",
        borderColor: "#FFF",
        color: Colors.darkBlue,
        paddingRight: 15,
        paddingLeft: 40,
        borderWidth: .5,
        fontFamily: Fonts.regular,
        fontWeight: "400",
        fontSize: 15,
        overflow: "hidden",
        marginVertical: 5,
        alignSelf: "center"
    },
})
export default Paymenpanel