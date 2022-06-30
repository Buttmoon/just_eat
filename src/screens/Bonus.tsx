import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, SafeAreaView, TouchableOpacityProps, Image, StyleSheet, Dimensions, KeyboardAvoidingView, Alert } from 'react-native'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import { Fonts, IOClientPrivate } from '../tools'
//import { TouchableOpacity } from 'react-native-gesture-handler'
import CloseIcon from '../components/buttons/CloseIcon'
import { useStores } from '../models/rootStore'
import { CDN_GETTER, Colors } from '../tools'
import Animated, { useAnimatedStyle, useDerivedValue, useSharedValue, withTiming } from 'react-native-reanimated'
import EditName from '../components/Editname'
import { boolean } from 'mobx-state-tree/dist/internal'
import AnimatedLottieView from 'lottie-react-native'
import { ReText } from 'react-native-redash'
import { RegistrationBtn, RegistrationText } from '../styledComponents'
import BackIconTwo from '../components/buttons/backTwo'
const ImagePicker = require("react-native-customized-image-picker").default;
interface Props {
    navigation: any
}
const DEMO_PROFILE = {
    avatar: "https://res.cloudinary.com/dupagadir/image/upload/s--8Ccw6QXC--/q_auto:eco/v1636220727/pimstea/a836b7b5ec4b378e4f3b95cc90e5d7d4_y3yk9b.jpg",
    name: "Неизвестный",
    tel: "+7 985 132 0202",
}
// const ButtonTT = ({ color = Colors.darkBlue, ...props }: TouchableOpacityProps | any) => {
//     return (
//         <TouchableOpacity {...props} style={styles.btn}>
//             <Text style={[styles.btntext, { color: color }]}>
//                 {props.children}
//             </Text>
//         </TouchableOpacity>
//     )
// }
const { width, height } = Dimensions.get("screen");
const animation = require('../assets/animations/bonus.json');
var interva: NodeJS.Timer;
const Bonus = ({ navigation }: Props) => {
    const { usersStore } = useStores();
    const [profilereset, setProfilereset] = useState(true);
    const hellotext = "Бонус не засчитывается!";
    const progress = useSharedValue(0);
    let max = hellotext.length;
    const [editnamestate, setEditnameState] = useState<boolean>(false)
    const formatedText = useDerivedValue(() => hellotext.substring(0, progress.value))

    // useEffect(()=>{
    //     // let tim = setTimeout(()=>checkDevice(),5000)
    //     progress.value = withTiming(max, {
    //       duration:3000
    //     })
    //      interva = setInterval(()=>{
    //        progress.value = 0;
    //       progress.value = withTiming(max, {
    //         duration:3000
    //       })
    //      }, 5000)
    //     return ()=>clearInterval(interva)
    //   }, [])
    // const editName = () => {
    //     setEditnameState(true)
    // }
    // const logOut = () => {
    //     usersStore.setFingerPrint("")
    //     usersStore.setPhone("")
    //     navigation.navigate("Regup")
    // }
    // const changeAvatar = () => {
    //     ImagePicker.openPicker({
    //         mediaType: "photo",
    //         quality: .8,
    //         selectionLimit: 1,
    //         includeBase64: true
    //     }).then((image: any) => {
    //         let { size, path, height, width, data }: { path?: any, size?: any, height?: any, width?: any, data?: any } = image[0];
    //         let _pathlength = String(path).split("/");
    //         let fileName = _pathlength[_pathlength.length - 1];
    //         let payload = { phone: usersStore.phone, file: data, filename: fileName, size, height, width };
    //         IOClientPrivate(usersStore.fingerPrint, usersStore.phone as string).emit("call", "profile.uploadAvatar", payload, (err: any, res: any) => {
    //             if (res.success) { usersStore.setAvatar(CDN_GETTER(108, res.name, 108)); setProfilereset(false); setProfilereset(true) };
    //             // console.log("avatar:", res,err);    
    //         })
    //     }).catch((err: any) => {
    //         Alert.alert("error: uploading")
    //     })
    // }
    return (
        <SafeAreaView style={styles.profile_wrapper}>
            <TouchableOpacity style={{
                shadowColor: "#000",
                shadowOffset: {
                    width: 0,
                    height: 0,
                },
                shadowOpacity: 0.25,
                shadowRadius: 1.84,
                backgroundColor: "#fff",
                height: 65,
                width: 65,
                marginHorizontal: 10,
                flexDirection: "row",
                alignItems: "center",
                borderRadius: 60,
                margin:14,
                justifyContent: "center",
                // alignItems:"flex-end",
                alignSelf: "flex-end"
            }} onPress={() => navigation.navigate("Profile")}>
                {/* <React.Fragment> */}
                <Image source={{ uri: usersStore.avatar || DEMO_PROFILE.avatar }} style={styles.avatar} />
                {/* <CloseIcon size={50} onPress={() => navigation.navigate("Home")} style={{

                    shadowColor: "#000",
                    // shadowOffset: {
                    //     width: 0,
                    //     height: 0,
                    // },
                    // shadowOpacity: 0.54,
                    // shadowRadius: 0.1,

                    elevation: 10,
                    marginHorizontal:10,
                    // borderColor:"#ccc",
                    // borderWidth:1,
                    borderRadius:25           
                    }} /> */}

                {/* </React.Fragment> */}
            </TouchableOpacity>
            <View style={styles.profile}>
                <AnimatedLottieView speed={.5} style={styles.Hello} source={animation} autoPlay loop />
                {/* <ReText  text={formatedText} style={styles.hellotext} /> */}
                <Text allowFontScaling={false} style={{
                    fontFamily: Fonts.bold,
                    fontSize: 30,
                    fontWeight: "700",
                    marginVertical: 65
                }}>
                    {hellotext}
                </Text>
                <RegistrationBtn style={{
                alignSelf:"center",
                // justifyContent:"space-evenly",
                flexDirection:"row",
                backgroundColor:"#000"
            }} onPress={() => navigation.goBack()}>
                <BackIconTwo style={{
                    flex:.1
                }} size={50} fill={"#fff"} />
                <RegistrationText style={{
                    flex:.9,
                    paddingRight:"10%"
                }}>
                    Назад
                </RegistrationText>
            </RegistrationBtn>
            </View>
            
        </SafeAreaView>
    )
}
const styles = StyleSheet.create({
    Hello: {
        // backgroundColor:'#ccc',
        width: 300,
        // height:150,
        marginBottom: -100,
        transform: [{
            rotate: '1.2deg',
        }],
        // alignSelf:"flex-start",
        //  marginLeft:10,
    },
    hellotext: {
        fontFamily: Fonts.bold,
        fontSize: 60,
        textAlign: "center",
        color: Colors.darkBlue,
        alignSelf: "center",
        height: "auto",
        width: width * .8,
        minHeight: 250,
        paddingVertical: 0,
        textAlignVertical: "center",
    },
    tools: {
        width: "100%",
        height: 148,
        flexDirection: "column",
        flex: 1,
        alignSelf: "center",
        alignItems: "center"
    },
    tel: {
        fontFamily: "SF Pro Display",
        fontSize: 15,
        color: Colors.gray
    },
    name: {
        fontFamily: "SF Pro Display",
        fontSize: 30,
        fontWeight: "bold",
        color: Colors.darkBlue,
        marginTop: 15,
        marginBottom: 5
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        margin: 10,
        borderColor: "#cccccc99",
        borderWidth: 3,
    },
    profile_wrapper: {
        flex: 1,
        flexDirection: "column",
        backgroundColor: "#eeeeee"
        // alignItems: "center",
        // width:Dimensions.get("screen").width
        // justifyContent: "center"
    },
    profile: {
        width: width,
        flexDirection:"column",
        justifyContent:"space-evenly",
        alignItems:"center",
        flex: 1,
        alignSelf: "center",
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
export default Bonus


