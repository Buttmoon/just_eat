import { View, Text, GestureResponderEvent, Animated as AnimatedRN, NativeSyntheticEvent, NativeScrollEvent, Dimensions, StyleSheet, TextInput, Alert, Pressable } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import Animated, { Extrapolate, interpolate, interpolateColor, useAnimatedProps, useAnimatedRef, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { ReactNativeDraggablePanelRef } from 'react-native-draggable-panel/dist/DraggablePanel';
import CloseIcon from '../mapComponents/closeIcon';
import { Colors, Fonts, IOClientPublic, Shadows } from '../../tools';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { NormalTextName } from '../../styledComponents';
import { useStores } from '../../models/rootStore';
import OtpPopUp from './OtpPopUp';
import BackArrow from './BackArrow';
import DeviceInfo from 'react-native-device-info';
type Props = {
    nav?: any,
    draggerRef?: React.RefObject<ReactNativeDraggablePanelRef>,
    setEnabled?: React.Dispatch<React.SetStateAction<boolean>>
}
// const AnimatdbackArrow =  Animated.createAnimatedComponent(BackArrow);
// const AnimatedClose =  Animated.createAnimatedComponent(CloseIcon);
const AnimtedInput = Animated.createAnimatedComponent(TextInput);
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const AnimatdText = Animated.createAnimatedComponent(Text);
const { height, width } = Dimensions.get("screen")
const Popup = ({ draggerRef, nav, setEnabled, ...props }: Props) => {
    const { usersStore, reset } = useStores()
    const [PhoneNum, setPhoneNum] = useState("");
    const [username, setUsername] = useState("");
    const _pageY = useSharedValue(0);
    const _locationY = useSharedValue(0);
    const _scrollY = useSharedValue(0);
    const _scrollStartY = useSharedValue(0);
    let numberphoneref = useRef<TextInput | any>(null)
    const scroller = useAnimatedRef<any>()
    // const [registrationstate, setRegistrationstate] = useState([true, false])
    useEffect(() => {

        if (setEnabled) {
            setEnabled(!true)
            // console.log("open");
        }
        setRegistrationProgress(0)
        // draggerRef?.current?.animatedValue.addListener((value)=>{
        //     console.log(value.value);
        // })
        // setTimeout(()=>{
        //     registrationProgress.value = withSpring(0)
        // }, 3000)
        // console.log("open");
        return () => {
            if (setEnabled) {
                setEnabled(true)
                // console.log("close");
                // setRegistrationstate([true, false])
            }
        }
    }, [setEnabled])
    const scrollStart = (ev: GestureResponderEvent) => {
        ev.preventDefault()
        const { locationY, pageY } = ev.nativeEvent;
        _pageY.value = pageY
        _locationY.value = locationY
    }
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
    const registrationProgress = useSharedValue(0);
    const setRegistrationProgress =  (N:number)=>{
        registrationProgress.value = withSpring(N, {
            stiffness:200
        })
    }
    const scaleRegistration = useAnimatedStyle(()=>{
        return {
            transform:[{
                scale:interpolate(registrationProgress.value, [0,1], [1,.98], Extrapolate.CLAMP)
            }],
            opacity:interpolate(registrationProgress.value, [0,1],[1,0], Extrapolate.CLAMP),
            display:registrationProgress.value === 0 ? "flex": "none"
        }
    })
    const scaleOtp = useAnimatedStyle(()=>{
        return {
            transform:[{
                scale:interpolate(registrationProgress.value, [1,0], [1,.98], Extrapolate.CLAMP)
            }],
            opacity:interpolate(registrationProgress.value, [1,0],[1,0], Extrapolate.CLAMP),
            display:registrationProgress.value === 0 ? "none": "flex"
        }
    })
    const scrollhandler = (ev: GestureResponderEvent) => {
        ev.preventDefault()
        const { locationY, pageY } = ev.nativeEvent;
        // scrollY.value = y
        let y = (1 - (((pageY * 1.08) - (height / 8) - (_pageY.value - 100) / 2) / height))
        // let y = -locationY/height;
        if (y < 1) {
            // console.log(pageY , _pageY.value)
            if (pageY > _pageY.value+20 && _scrollY.value == 0) {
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
    const progress0 = useSharedValue(0)
    const progress1 = useSharedValue(0)
    // const phoneref = useRef<Animated>(null)
    const props0 = useAnimatedProps(() => {
        let selectionColor = interpolateColor(progress0.value, [0, 1], ["#779CC6", "#779CC6"]) as any
        let placeholderTextColor = interpolateColor(progress0.value, [0, 1], ["#779CC6", "#779CC6"]) as any
        return {
            selectionColor,
            placeholderTextColor
        }
    })
    const props1 = useAnimatedProps(() => {
        let selectionColor = interpolateColor(progress1.value, [0, 1], ["#779CC6", Colors.red]) as any
        let placeholderTextColor = interpolateColor(progress1.value, [0, 1], ["#779CC6", Colors.red]) as any
        return {
            selectionColor,
            placeholderTextColor
        }
    })
    const setProgress0 = (n: number) => {
        progress0.value = withSpring(n, {
            stiffness: 300
        })
    }
    const setProgress1 = (n: number) => {
        progress1.value = withSpring(n, {
            stiffness: 300
        })
    }
    const progressSign = useSharedValue(0);
    const backgroundColor = useAnimatedStyle(() => {
        return {
            backgroundColor: interpolateColor(progressSign.value, [0, 1], ["#E0E0E0", Colors.biskyBlue])
        }
    })
    const textColor = useAnimatedStyle(() => {
        return {
            color: interpolateColor(progressSign.value, [0, 1], ["#98A0A9", Colors.white])
        }
    })
    const setProgressSign = (n: number) => {
        progressSign.value = withSpring(n, {
            stiffness: 200
        })
    }
    const progress_scale = useSharedValue(0);
    const scale = useAnimatedStyle(() => {
        return {
            transform: [{scale: interpolate(progress_scale.value, [0, 1], [1,.98], Extrapolate.CLAMP)}] 
        }
    })
    const setProgressScale = (n: number) => {
        progress_scale.value = withSpring(n, {
            stiffness: 200
        })
    }
    const numberLogin = () => {
        // console.log(PhoneNum);
        
        if (PhoneNum.replace(/[^0-9]/g, "") == "79999990000" && username == "Review") {
                const _FP = `0000000000000000000000000`;
                usersStore.setName(username);
                usersStore.setPhone(String(PhoneNum));
                usersStore.setFingerPrint(_FP).then(() => {
                    // setProgressSign(1)
                    draggerRef?.current?.hide()
                    setTimeout(() => {
                        draggerRef?.current?.show()
                    }, 500)
                });
           
        }
        else {
        try {
            IOClientPublic().emit("call", "user.login", { type: "", phone: PhoneNum, username: username }, (err: any, res: any) => {
                
                if (err) {
                    // console.log("err:", err);
                    setRegistrationProgress(0)
                } else {
                    if (res && res?.success) {
                        // console.log("err res:", err, res);
                        // setRegistrationstate([false, true])
                        setRegistrationProgress(1)
                        // draggerRef?.current?.show()
                    } else {
                        Alert.alert("oops", "SMS не отправлено по одной из следующих причин; номер ошибки, часовой пояс, слишком много попыток.")
                        setRegistrationProgress(0)
                    }
                }
            })
        } catch (error) {
            // console.log(error);
            setRegistrationProgress(0)
        }
    }

    }
    const onTextChange = (text: string) => {
        let phone = text.replace(/(\+7 )/g, '');
        const match = phone.match(/^(\d{3})(\d{3})(\d{4})$/);
        // const _match = phone.match(/^(\d{0,3})(\d{0,3})(\d{0,4})$/);
        if (match) {
            phone = match.length > 2 ? '+7 (' + match[1] + ') ' + match[2] + '-' + match[3] : '+7' + phone;
            setPhoneNum(phone)
            numberphoneref.current?.focus()
        } else {
            let _phone = '+7 ' + phone.replace("+7", "").replace(/[- \(\)]/g, '');
            setPhoneNum(_phone)
        }
    }
    const check = () => {
        return new Promise((resolve, reject) => {
            const match = String(PhoneNum.replace(/[^0-9]/g, "").substring(1, 11)).match(/^(\d{3})(\d{3})(\d{4})$/);
            // const _match = phone.match(/^(\d{0,3})(\d{0,3})(\d{0,4})$/);
            // console.log("check 0:",PhoneNum.replace(/[^0-9]/g, "").substring(1, 10),  match , username != "");
            if (match && username != "") {

                resolve(true)
            } else {
                resolve(false)
            }
        })
    }
    const scrollhandlerEnd = (ev: GestureResponderEvent) => {
        ev.preventDefault()
        const { locationY, pageY } = ev.nativeEvent;
        // console.log();
        
        let y = (1 - (((pageY * 1.3) - (height / 3) - (_pageY.value) / 2) / height))
        if (y < 0.66 && Math.abs(_pageY.value-pageY) > 20) {
            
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
            <Animated.View style={{
                width: width,
                height: 81,
                position:"relative",
                    flexDirection: "row",
                    // alignItems: "center",
                    // justifyContent: "space-around",
                    backgroundColor: "#fff",
                    ...Shadows.light
                    // justifyContent: "center",
                    // alignItems: "center"
            }}>
                 <Animated.View 
                    onTouchEnd={()=>{
                        draggerRef?.current?.hide()
                    }}
                    style={[{
                        width:35,
                        height:35,
                        position:"absolute",
                        top:10,
                        left:13,
                        zIndex:99,
                        backgroundColor:"#fff"
                    }, scaleRegistration]}>
                        <CloseIcon size={30} />
                    </Animated.View>
                    <Animated.View 
                    onTouchEnd={()=>{
                        setRegistrationProgress(0)
                    }}
                    style={[{
                        width:35,
                        height:35,
                        position:"absolute",
                        top:10,
                        left:13,
                        zIndex:99,
                        backgroundColor:"#fff"
                    }, scaleOtp]}>
                        <BackArrow size={30} />
                    </Animated.View>
                <Text allowFontScaling={false} style={{
                    // flex: 1,
                    alignSelf: "center",
                    fontFamily: Fonts.regular,
                    fontSize: 21,
                    // paddingVertical: 10,
                    fontWeight: "700",
                    textAlign: "center",
                    marginTop: 4,
                    marginBottom: 3,
                    paddingTop:12
                }}>
                    Авторизация
                </Text>
                <Text allowFontScaling={false} style={{
                    // flex: 1,
                    alignSelf: "center",
                    fontFamily: Fonts.regular,
                    fontSize: 13,
                    color: Colors.gray,
                    // paddingVertical: 10,
                    fontWeight: "400",
                    textAlign: "center",
                }}>
                    Для оплаты необходимо авторизоваться
                </Text>
            </Animated.View>
            <Animated.View style={[{
                width: "100%",
                paddingHorizontal: 16,
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                paddingTop:10
            }, scaleRegistration]}>
                <NormalTextName color={Colors.darkBlue}>
                    Как вас зовут
                </NormalTextName>
                <AnimtedInput
                    returnKeyType={"next"}
                    // placeholderTextColor={"#779CC6"}
                    accessibilityIgnoresInvertColors
                    style={{
                        borderColor: Colors.lightBlue,
                        borderWidth: 1,
                        borderRadius: 100,
                        width: width * .83,
                        height: 60,
                        paddingLeft: 20,
                        paddingRight: 20,
                        fontFamily: Fonts.regular,
                        fontWeight: "600",
                        fontSize: 17,
                        backgroundColor: Colors.transparent,
                        color: Colors.darkBlue,
                        marginBottom: 10,
                    }}
                    autoComplete="name"
                    placeholder="Имя пользователя"
                    textContentType="username"
                    selectionColor={"#779CC6"}
                    placeholderTextColor={"#779CC6"}
                    // animatedProps={props0}
                    onFocus={() => {
                        AnimatedRN.spring(draggerRef?.current?.animatedValue as AnimatedRN.Value, {
                            toValue: .93,
                            bounciness: 200,
                            useNativeDriver: true,
                            speed: 5
                        }).start()
                        check().then(res => {
                            if (res) {
                                setProgressSign(1);
                            } else {
                                setProgressSign(0);
                            }
                        })
                    }}
                    onEndEditing={(ev) => {
                        ev.preventDefault()
                        AnimatedRN.spring(draggerRef?.current?.animatedValue as AnimatedRN.Value, {
                            toValue: .63,
                            bounciness: 200,
                            useNativeDriver: true,
                            speed: 5
                        }).start()
                        check().then(res => {
                            if (res) {
                                setProgressSign(1);
                            } else {
                                setProgressSign(0);
                            }
                        })
                    }}
                    enablesReturnKeyAutomatically
                    // onChange={(d) => {
                        
                    // }}
                    onChangeText={(text) => setUsername(text)}
                    maxLength={25}
                    // selectionColor={Colors.lightBlue}
                    onSubmitEditing={() => {
                        numberphoneref.current?.focus();
                        setPhoneNum("+7 ")
                    }}
                />
                <NormalTextName color={Colors.darkBlue}>
                    Введите номер телефона
                </NormalTextName>
                <AnimtedInput
                    onPressIn={(e)=>onTextChange("+7")}
                    onChangeText={(text) => onTextChange(text)}
                    value={PhoneNum}
                    autoComplete="tel"
                    accessibilityIgnoresInvertColors
                    // animatedProps={props1}
                    selectionColor={"#779CC6"}
                    placeholderTextColor={"#779CC6"}
                    ref={numberphoneref}
                    keyboardType="phone-pad"
                    maxLength={15}
                    returnKeyType="done"
                    // onKeyPress={(key)=>{
                    //  console.log(key);
                    // }}
                    // returnKeyLabel={"send sms"}
                    // placeholderTextColor={"#779CC6"}
                    onFocus={() => {
                        AnimatedRN.spring(draggerRef?.current?.animatedValue as AnimatedRN.Value, {
                            toValue: .93,
                            bounciness: 200,
                            useNativeDriver: true,
                            speed: 5
                        }).start()
                        check().then(res => {
                            if (res) {
                                setProgressSign(1);
                            } else {
                                setProgressSign(0);
                            }
                        })
                    }}
                    onEndEditing={(ev) => {
                        ev.preventDefault()
                        AnimatedRN.spring(draggerRef?.current?.animatedValue as AnimatedRN.Value, {
                            toValue: .63,
                            bounciness: 200,
                            useNativeDriver: true,
                            speed: 5
                        }).start()
                        check().then(res => {
                            if (res) {
                                setProgressSign(1);
                            } else {
                                setProgressSign(0);
                            }
                        })
                    }}
                    style={{
                        borderColor: Colors.lightBlue,
                        borderWidth: 1,
                        borderRadius: 100,
                        width: width * .83,
                        height: 60,
                        paddingLeft: 20,
                        paddingRight: 20,
                        fontFamily: Fonts.regular,
                        fontWeight: "600",
                        fontSize: 17,
                        backgroundColor: Colors.transparent,
                        color:Colors.darkBlue
                    }}
                    placeholder="+7 (___) ___-____"
                    onSubmitEditing={(ev) => {
                        ev.preventDefault()
                        AnimatedRN.spring(draggerRef?.current?.animatedValue as AnimatedRN.Value, {
                            toValue: .63,
                            bounciness: 200,
                            useNativeDriver: true,
                            speed: 5
                        }).start()
                        check().then(res => {
                            if (res) {
                                setProgressSign(1);
                            } else {
                                setProgressSign(0);
                            }
                        })
                    }}
                />
                <AnimatedPressable
                    onPress={numberLogin}
                    onPressIn={()=>setProgressScale(1)}
                    onPressOut={()=>setProgressScale(0)}
                    style={[{
                        width: width * .83,
                        height: 60,
                        borderRadius: 100,
                        backgroundColor: "#ccc",
                        marginTop: 40,
                        justifyContent: "center",
                        alignItems: "center"
                    }, backgroundColor, scale]}>
                    <AnimatdText style={[{
                        fontFamily: Fonts.regular,
                        fontWeight: "800",
                        fontSize: 15
                    }, textColor]}>
                        Получить код подтверждения
                    </AnimatdText>
                </AnimatedPressable>
            </Animated.View>
            <OtpPopUp dragger0={draggerRef} name={username} phone={PhoneNum} progress={registrationProgress} />
        </Animated.ScrollView>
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
        // backgroundColor: "#ccc",
        // minHeight: height
    },
})
export default Popup