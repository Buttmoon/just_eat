import DeviceInfo from 'react-native-device-info';
import { Alert, Animated as AnimatedRN, Dimensions, Keyboard, Pressable, StyleSheet, Text, View } from 'react-native'
import Animated, { Extrapolate, interpolate, interpolateColor, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import React, { useEffect, useState } from 'react'
import { Colors, Fonts, IOClientPublic } from '../../tools';
import { useStores } from '../../models/rootStore';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import { NormalText } from '../../styledComponents';
import CodeCounter from '../codeCounter';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { ReactNativeDraggablePanelRef } from 'react-native-draggable-panel/dist/DraggablePanel';

type Props = {
    progress?: Animated.SharedValue<number>,
    phone?: string | any,
    name?: string | any,
    dragger0?: React.RefObject<ReactNativeDraggablePanelRef> | any
}
const { width, height } = Dimensions.get("screen");
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const AnimatdText = Animated.createAnimatedComponent(Text);
const OtpPopUp = ({ progress, dragger0, phone, name, ...props }: Props) => {
    const [seconds, setSeconds] = useState(50);
    // console.log();

    const scaleOtp = useAnimatedStyle(() => {
        return progress ? {
            transform: [{
                scale: interpolate(progress.value, [1, 0], [1, .98], Extrapolate.CLAMP)
            }],
            opacity: interpolate(progress.value, [1, 0], [1, 0], Extrapolate.CLAMP),
            display: progress.value === 0 ? "none" : "flex"
        } : {}
    })
    // const progress0 = useSharedValue(0);
    const [bordercolor, setBorderColor] = useState(Colors.lightBlue);
    const [errorstatus, setErrorstatus] = useState(false);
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
    useEffect(() => {
        setBorderColor(Colors.lightBlue)
        setErrorstatus(false)

    }, [])
    const resend = () => {
        setSeconds(50)
        /* console.log("resend"); */
        numberLogin(phone, name);
        resendState();
    }
    const numberLogin = (PhoneNum: string | number, username: string) => {
        // console.log("call", "user.login",{type:"", phone:PhoneNum, username:username});
        try {
            IOClientPublic().emit("call", "user.login", { type: "", phone: PhoneNum, username: username }, (err: any, res: any) => {
                if (err) {
                    Alert.alert("неправильный код OTP")
                } else {
                    if (res && res?.success) {
                        setProgressSign(1)
                    }
                }
            })
        } catch (error) {
            // console.log(error);
        }

    }
    useEffect(() => {
        var _a;
        let int = setInterval(() => {
            if (seconds > 0) {
                setSeconds(seconds - 1);
            }
        }, 1000)
        const did_hide = Keyboard.addListener("keyboardWillHide", ()=>{
            AnimatedRN.spring(dragger0?.current?.animatedValue as AnimatedRN.Value, {
                toValue: .66,
                bounciness: 200,
                useNativeDriver: true,
                speed: 5
            }).start()
        })
        return () => {
            clearInterval(int);
            (_a = did_hide) === null || _a === void 0 ? void 0 : _a.remove();
        };
    });

    const resendState = () => {
        setBorderColor(Colors.lightBlue)
        setErrorstatus(false)
    }
    const { usersStore, favsStore } = useStores();
    const [code, setcode] = useState("");
    const verifyOtp = (code: string) => {
        DeviceInfo.getMacAddress().then((mac) => {
            let systemName = DeviceInfo.getSystemName();
            let uniqueId = DeviceInfo.getUniqueId();
            const _FP = `${systemName + uniqueId + mac}`;
            setProgressSign(1)
            IOClientPublic().emit("call", "user.otp", { phone: phone || "+212709251456", FP: _FP, code: code }, (err: any, res: any) => {
                if (err) {
                    Alert.alert("Неправильный код", "пробовать снова")
                    // setProgress0(1)
                    setBorderColor(Colors.scarletRed)
                    setErrorstatus(true)
                    setcode("")
                    setProgressSign(0)
                } else {
                    if (res?.success) {
                        // console.log("avatar:",res.avatar);   
                        if(res.avatar){
                            usersStore.setAvatar(res.avatar)
                          }
                        usersStore.setName(name);
                        usersStore.setPhone(phone);
                        usersStore.setFingerPrint(_FP).then(() => {
                            // setProgressSign(1)
                            setBorderColor(Colors.green)
                            setErrorstatus(false)

                        });
                    } else {
                        // Alert.alert("Неправильный код", "пробовать снова")
                        // setProgress0(1)
                        setBorderColor(Colors.scarletRed)
                        setErrorstatus(true)
                        setcode("")
                        setProgressSign(0)
                    }
                }
            })
        })
    }
    return (
        <Animated.View style={[{
            width: "100%",
            // paddingHorizontal: 16,
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: ""
        }, scaleOtp]}>
            <NormalText type='normal' position='left' style={{
                fontWeight: "600",
                marginLeft: "6%",
                color: Colors.darkBlue
            }}>
                Введите код, который мы отправили на указанный номер
            </NormalText>
            {/* <Code code={'0000'} /> */}
            <OTPInputView
                style={{ width: 311, height: 80 }}
                pinCount={4}
                placeholderTextColor="#fff"
                placeholderCharacter=""
                selectionColor="#ccc"
                code={code} //You can supply this prop or not. The component will be used as a controlled / uncontrolled component respectively.
                onCodeChanged={code => { setcode(code) }}
                keyboardAppearance="dark"
                autoFocusOnLoad={false}
                onFocus={(ev)=>{
                    AnimatedRN.spring(dragger0?.current?.animatedValue as AnimatedRN.Value, {
                        toValue: .93,
                        bounciness: 200,
                        useNativeDriver: true,
                        speed: 5
                    }).start()
                }}
                codeInputFieldStyle={{
                    ...styles.underlineStyleBase,
                    borderColor: bordercolor,
                    fontWeight: "800",
                    color: Colors.darkBlue
                }}
                onCodeFilled={(code => {
                    verifyOtp(code)
                    AnimatedRN.spring(dragger0?.current?.animatedValue as AnimatedRN.Value, {
                        toValue: .63,
                        bounciness: 200,
                        useNativeDriver: true,
                        speed: 5
                    }).start()
                })}
            />

            <CodeCounter count={seconds} errorstatus={errorstatus} resend={resend} back={() => {
                /// back event
            }} />
            <AnimatedPressable
                // onPressIn={()=>{
                //     console.log("in");
                // }}
                // onTouchEnd={()=>{
                //     console.log("end");

                // }}
                // onTouchStart={()=>{
                //     console.log("start");
                // }}
                onPress={() => {
                    if (code) {
                        dragger0?.current?.hide()
                        setTimeout(() => {
                            dragger0?.current?.show()
                        }, 500)
                    }
                }}
                style={[{
                    width: width * .83,
                    height: 60,
                    borderRadius: 100,
                    backgroundColor: "#ccc",
                    marginTop: 40,
                    justifyContent: "center",
                    alignItems: "center"
                }, backgroundColor]}>
                <AnimatdText style={[{
                    fontFamily: Fonts.regular,
                    fontWeight: "800",
                    fontSize: 15
                }, textColor]}>
                    Продолжить
                </AnimatdText>
            </AnimatedPressable>
        </Animated.View>
    )
}
const styles = StyleSheet.create({
    underlineStyleBase: {
        width: 71.75,
        height: 60,
        // borderColor: "#779CC6",
        borderWidth: 1,
        borderRadius: 24,
    },
})
export default OtpPopUp
