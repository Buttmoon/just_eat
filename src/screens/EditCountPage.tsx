import React, { useEffect, useRef, useState } from 'react'
import { View, Text, TouchableOpacity, SafeAreaView, TouchableOpacityProps, Image, StyleSheet, Dimensions, KeyboardAvoidingView, Alert, TextInput, BackHandler, Keyboard, Pressable } from 'react-native'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import { clickhaptic, Fonts, IOClientPrivate, IOClientPublic, Shadows } from '../tools'
//import { TouchableOpacity } from 'react-native-gesture-handler'
import CloseIcon from '../components/buttons/CloseIcon'
import { useStores } from '../models/rootStore'
import { CDN_GETTER, Colors } from '../tools'
import Animated, { Extrapolate, interpolate, interpolateColor, useAnimatedProps, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import EditName from '../components/Editname'
import { onSnapshot } from 'mobx-state-tree'
import EditIcon from '../components/profileItems/EditIcon'
import { NormalTextName } from '../styledComponents'
import BackIconTwo from '../components/buttons/backTwo'
import BackIcon from '../components/buttons/BackIcon'
import ProfileIconsNew from '../components/profileItems/Icon'
const ImagePicker = require("react-native-customized-image-picker").default;
interface Props {
    navigation: any
}
const DEMO_PROFILE = {
    avatar: "https://res.cloudinary.com/dupagadir/image/upload/s--8Ccw6QXC--/q_auto:eco/v1636220727/pimstea/a836b7b5ec4b378e4f3b95cc90e5d7d4_y3yk9b.jpg",
    name: "Неизвестный",
    tel: "+7 985 132 0202",
}
const { width, height } = Dimensions.get("screen");
const ButtonTT = ({ color = Colors.darkBlue, ...props }: TouchableOpacityProps | any) => {
    return (
        <TouchableOpacity {...props} style={styles.btn}>
            <Text allowFontScaling={false} style={[styles.btntext, { color: color }]}>
                {props.children}
            </Text>
        </TouchableOpacity>
    )
}
const AnimatedInput = Animated.createAnimatedComponent(TextInput);

const EditCountPage = ({ navigation }: Props) => {
    const { usersStore, ShopsStore, ConfigsStore, AddressStore } = useStores();
    const [profilereset, setProfilereset] = useState(true);
    const [editnamestate, setEditnameState] = useState<boolean>(false)
    const [PhoneNum, setPhoneNum] = useState("");
    const [username, setUsername] = useState("");
    const progress0 = useSharedValue(0)
    const progress1 = useSharedValue(0)
    const [avatar, setAvatar] =  useState<any>("");

    const editName = () => {
        // console.log(username);

        let payload = {
            fingerprint: usersStore.fingerPrint,
            phone: usersStore.phone,
            username: username || usersStore.name,
            address: usersStore.address || usersStore.delivery ?
                `${AddressStore.getActive()?.appartement},${AddressStore.getActive()?.home},${AddressStore.getActive()?.city}
            ${AddressStore.getActive()?.etage}, ${AddressStore.getActive()?.route}, ${AddressStore.getActive()?.city}` :
                `${ShopsStore.getActive()?.location}, ID=${ShopsStore.getActive()?.id}`
        }
        IOClientPrivate(usersStore.fingerPrint, usersStore.phone as string)
            .emit("call", "profile.edit", payload, (err: any, res: any) => {
                if (res.status) {
                    usersStore.setName(username)
                    Alert.alert("Данные сохранены")
                };
                if (err) Alert.alert("username update error!")
            })
    }
    useEffect(() => {
        setPhoneNum(usersStore.phone as any)
        setAvatar(usersStore.avatar)
        setUsername(usersStore.name as any)
        const dispose =  onSnapshot(usersStore,(snap)=>{
            setUsername(snap.name as any)
            setAvatar(snap.avatar)
        })
        return ()=>{
            dispose()
        }
    }, [])
    const [edit, setEdit] = useState(0)
    // console.log(usersStore.avatar);
    const props0 = useAnimatedProps(() => {
        let selectionColor = interpolateColor(progress0.value, [0, 1], [Colors.white, Colors.red]) as any
        let placeholderTextColor = interpolateColor(progress0.value, [0, 1], [Colors.white, Colors.red]) as any
        return {
            selectionColor,
            placeholderTextColor
        }
    })
    const props1 = useAnimatedProps(() => {
        let selectionColor = interpolateColor(progress1.value, [0, 1], [Colors.white, Colors.red]) as any
        let placeholderTextColor = interpolateColor(progress1.value, [0, 1], [Colors.white, Colors.red]) as any
        return {
            selectionColor,
            placeholderTextColor
        }
    })
    let numberphoneref = useRef<TextInput | any>(null)

    // const logOut = () => {
    //     usersStore.setFingerPrint("")
    //     usersStore.setPhone("")
    //     navigation.navigate("Regup")
    // }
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
    const changeAvatar = () => {
        ImagePicker.openPicker({
            mediaType: "photo",
            quality: .8,
            selectionLimit: 1,
            includeBase64: true
        }).then((image: any) => {
            let { size, path, height, width, data }: { path?: any, size?: any, height?: any, width?: any, data?: any } = image[0];
            let _pathlength = String(path).split("/");
            let fileName = _pathlength[_pathlength.length - 1];
            let payload = { phone: usersStore.phone, file: data, filename: fileName, size, height, width };
            IOClientPrivate(usersStore.fingerPrint, usersStore.phone as string).emit("call", "profile.uploadAvatar", payload, (err: any, res: any) => {
                if (res&&res?.success) {
                    usersStore.setAvatar(CDN_GETTER(108, res.name, 108)); setProfilereset(false); setProfilereset(true);
                    if (navigation.state.params?.setAvatarAgain) {
                        navigation.state.params?.setAvatarAgain(CDN_GETTER(108, res.name, 108))
                    }
                };
                // console.log("avatar:", res,err);    
            })
        }).catch((err: any) => {
            Alert.alert("error: uploading")
        })
    }
    const opacityprogress = useSharedValue(0)
    const opacity = useAnimatedStyle(() => {
        return {
            // opacity: interpolate(opacityprogress.value, [0, 1], [1, 0], Extrapolate.CLAMP),
            zIndex: interpolate(opacityprogress.value, [0, 1], [1, -1], Extrapolate.CLAMP)
        }
    })
    const setopacityprogress = (n: number) => {
        opacityprogress.value = withSpring(n, {
            stiffness: 100
        })
    }
    const numberLogin = () => {
        // console.log("call", "user.login",{type:"", phone:PhoneNum, username:username});
        // if(PhoneNum == "+79999990000" && username == "review") 
        try {
            IOClientPublic().emit("call", "user.login", { type: "", phone: PhoneNum, username: username }, (err: any, res: any) => {
                if (err) {
                    // console.log("err:", err);
                } else {
                    // res?.success ? console.log("res:", res): console.log("res:", res);
                    if (res && res?.success) {
                        navigation.navigate("CodeVerification", { phone: PhoneNum, name: username, goback: "editprofile" })
                    } else {
                        // setiSvALID(false)
                        Alert.alert("oops", "SMS не отправлено по одной из следующих причин; номер ошибки, часовой пояс, слишком много попыток.")
                    }
                }
            })
        } catch (error) {
            // console.log(error);
        }

    }
    return (
        <SafeAreaView style={styles.profile_wrapper}>
            <Animated.View

                style={{
                    width: width,
                    height: 30,
                }}>

                <TouchableOpacity
                    onPress={() => {
                        navigation.navigate("Profile")
                    }}
                    style={{
                        flexDirection: "row",
                        justifyContent: "flex-start",
                        alignItems: "center",
                        paddingLeft: 9,
                        paddingVertical: 12,
                    }}>
                    <BackIconTwo size={30} />
                    <Text  allowFontScaling={false} style={{
                        fontFamily: Fonts.regular,
                        fontStyle: "normal",
                        fontWeight: "700",
                        fontSize: 18,
                        color: "#000"
                    }}>
                        Назад
                    </Text>
                </TouchableOpacity>
            </Animated.View>
            <Animated.View style={[styles.profile, opacity]}
                onTouchEnd={() => {
                    Keyboard.dismiss()
                }}
            >
                <TouchableWithoutFeedback onPress={changeAvatar}>
                    {(avatar || usersStore.avatar) ? <Image source={{ uri: avatar || usersStore.avatar || DEMO_PROFILE.avatar }} resizeMode="cover" style={styles.avatar} /> :
                        <ProfileIconsNew size={90} style={{
                            ...Shadows.regular
                        }} />}
                </TouchableWithoutFeedback>
                <TouchableOpacity onPress={changeAvatar}>
                    <Text allowFontScaling={false} style={styles.name}>
                        Изменить фото
                    </Text>
                </TouchableOpacity>
            </Animated.View>
            <KeyboardAvoidingView behavior="padding"
                keyboardVerticalOffset={165}
                style={styles.tools}
            >
                <NormalTextName
                    style={{
                        paddingLeft: 10
                    }}
                    color={Colors.darkBlue}>
                    Как вас зовут
                </NormalTextName>
                <AnimatedInput
                    returnKeyType={"go"}
                    placeholderTextColor={"#779CC6"}
                    accessibilityIgnoresInvertColors
                    onFocus={() => {
                        setopacityprogress(1)
                    }}
                    onEndEditing={() => {
                        setopacityprogress(0)
                        if (username != usersStore.name) {
                            setEdit(0)
                        }
                        if (PhoneNum != usersStore.phone) {
                            setEdit(1)
                        }
                    }}
                    style={{
                        alignSelf: "center",
                        borderColor: Colors.lightBlue,
                        borderWidth: 1,
                        borderRadius: 100,
                        width: Dimensions.get("screen").width * .85,
                        height: 60,
                        paddingLeft: 20,
                        paddingRight: 20,
                        fontFamily: Fonts.regular,
                        fontWeight: "600",
                        fontSize: 17,
                        backgroundColor: Colors.transparent,
                        color: Colors.darkBlue
                    }}
                    autoComplete="name"
                    placeholder="Имя пользователя" textContentType="username"
                    animatedProps={props0}
                    onChangeText={(text) => setUsername(text)}
                    maxLength={25}
                    defaultValue={usersStore.name as any}
                    // selectionColor={Colors.lightBlue}
                    // onSubmitEditing={() => {
                    //     numberphoneref.current?.focus();
                    //     setPhoneNum("+7 ")
                    // }}
                    enablesReturnKeyAutomatically
                />
                <NormalTextName style={{
                    paddingLeft: 10
                }} color={Colors.darkBlue}>
                    Введите номер телефона
                </NormalTextName>

                <AnimatedInput
                    onChangeText={(text) => onTextChange(text)}
                    value={PhoneNum}
                    autoComplete="tel"
                    // accessibilityIgnoresInvertColors
                    animatedProps={props1}
                    onFocus={() => {
                        setopacityprogress(1)
                    }}
                    onEndEditing={() => {
                        setopacityprogress(0)
                        if (username != usersStore.name) {
                            setEdit(0)
                        }
                        if (PhoneNum != usersStore.phone) {
                            setEdit(1)
                        }
                    }}
                    defaultValue={usersStore.phone as any}
                    ref={numberphoneref}
                    keyboardType="number-pad"
                    maxLength={15}
                    returnKeyType="done"
                    // onKeyPress={(key)=>{
                    //  console.log(key);
                    // }}
                    // returnKeyLabel={"send sms"}
                    placeholder="+7 (___) ___-____"
                    placeholderTextColor={Colors.darkBlue}
                    style={{
                        alignSelf: "center",
                        borderColor: Colors.lightBlue,
                        borderWidth: 1,
                        borderRadius: 100,
                        width: Dimensions.get("screen").width * .85,
                        height: 60,
                        paddingLeft: 20,
                        paddingRight: 20,
                        fontFamily: Fonts.regular,
                        fontWeight: "600",
                        fontSize: 17,
                        backgroundColor: Colors.transparent,
                        color: Colors.darkBlue
                    }}
                // onSubmitEditing={numberLogin}
                />
            </KeyboardAvoidingView>
            <Pressable
                onPress={() => {
                    if (edit === 0) {
                        editName()
                    } else {
                        numberLogin()
                    }
                    clickhaptic()
                }}
                style={{
                    width: width * .89,
                    height: 60,
                    borderRadius: 100,
                    backgroundColor: Colors.biskyBlue,
                    alignSelf: "center",
                    justifyContent: "center",
                    alignItems: "center",
                    marginBottom: 30
                }}>
                <Text allowFontScaling={false} style={{
                    fontFamily: Fonts.regular,
                    fontSize: 17,
                    fontWeight: "800",
                    color: "#fff",
                    textAlign: "center"
                }}>
                    {["Сохранить", "Получить код подтверждения"][edit]}
                </Text>
            </Pressable>
            {/* {editnamestate && (
                <EditName setEditnamestate={setEditnameState} />
            )} */}
        </SafeAreaView>
    )
}
const styles = StyleSheet.create({
    tools: {
        width: "100%",
        height: 194,
        marginBottom: 60,
        flexDirection: "column",
        alignSelf: "center",
        // alignItems: "center",
        backgroundColor: "#fff"
    },
    tel: {
        fontFamily: "SF Pro Display",
        fontSize: 15,
        color: Colors.gray
    },
    name: {
        fontFamily: "SF Pro Display",
        fontSize: 14,
        fontWeight: "bold",
        color: Colors.biskyBlue,
        marginTop: 15,
        marginBottom: 5
    },
    avatar: {
        width: 136,
        height: 136,
        borderWidth: 2,
        // borderStyle:"solid",
        borderColor: "#e2e2e2",
        borderRadius: 68,
        overflow: "hidden",
    },
    profile_wrapper: {
        flex: 1,
        flexDirection: "column",
        backgroundColor: "#fff"
        // alignItems: "center",
        // width:Dimensions.get("screen").width
        // justifyContent: "center"
    },
    profile: {
        width: width,
        height: 190,
        justifyContent: "center",
        alignItems: "center",
        flex: 1,
        alignSelf: "center",
        // backgroundColor:"#ccc"
    },
    btntext: {
        fontFamily: Fonts.bold,
        fontSize: 30,
        marginVertical: 0,
        fontWeight: "bold",
        color: Colors.darkBlue
    },
    btn: {
        marginVertical: 10
    }
})
export default EditCountPage
