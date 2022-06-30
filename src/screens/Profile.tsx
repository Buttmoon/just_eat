import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, SafeAreaView, TouchableOpacityProps, Image, StyleSheet, Dimensions, KeyboardAvoidingView, Alert, Vibration } from 'react-native'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import { clickhaptic, Fonts, IOClientPrivate, makeid, Shadows } from '../tools'
//import { TouchableOpacity } from 'react-native-gesture-handler'
import CloseIcon from '../components/buttons/CloseIcon'
import { useStores } from '../models/rootStore'
import { CDN_GETTER, Colors } from '../tools'
import Animated, { useAnimatedStyle } from 'react-native-reanimated'
import EditName from '../components/Editname'
import { onSnapshot } from 'mobx-state-tree'
import EditIcon from '../components/profileItems/EditIcon'
import BorderProfile from '../components/profileItems/ProfileBorder'
import ProfileIconsNew from '../components/profileItems/Icon'
import ASDK, { ASDKDesignConfiguration, cardCheckType, navigationBarStyles } from "rn-asdk-tinkoff"
import { PASSWORD_TINKOFF_PRO, PUBLIC_KEY_TINKOFF, PUBLIC_KEY_TINKOFF_PRO, TERMINAL_KEY_TINKOFF_PRO } from 'react-native-dotenv'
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
const Tinkoff = new ASDK({
    test: false,
    terminal: TERMINAL_KEY_TINKOFF_PRO,
    password: PASSWORD_TINKOFF_PRO,
    publicKey: PUBLIC_KEY_TINKOFF,
    appleMerchantId: PUBLIC_KEY_TINKOFF_PRO,
    // enableCardScanner: true,
    design: {
        payButtonTitle: "Подтвердить",
        navigationBarColor: "225 225 225 0.8",
        navigationBarStyle: navigationBarStyles.translucent,
        navigationBarItemsTextColor: "28 28 28 0.87"
    } as ASDKDesignConfiguration
});
const Profile = ({ navigation }: Props) => {
    const { usersStore, favsStore } = useStores();
    const [username, setUsername] =  useState(usersStore.name);
    const [profilereset, setProfilereset] = useState(true);
    const [editnamestate, setEditnameState] = useState<boolean>(false)
    const [avatar, setAvatar] =  useState<any>("");
    const editName = () => {
        setEditnameState(true)
    }
    const setAvatarAgain = (av:string)=>{
        setAvatar(av)
    }
    useEffect(()=>{
        setAvatar(usersStore.avatar)
        // console.log(usersStore.avatar);
        
        setUsername(usersStore.name)
        const dispose =  onSnapshot(usersStore,(snap)=>{
            setUsername(snap.name)
            setAvatar(snap.avatar)
        })
        return ()=>{
            dispose()
        }
    }, [])
    const logOut = () => {
        usersStore.setFingerPrint("")
        usersStore.setPhone("")
        usersStore.setAvatar(null)
        favsStore.flash()
        navigation.navigate("Regup")
    }
    const addcard = ()=>{
        Tinkoff.AttachCard({
            customerKey:makeid(9),
            description:"discription",
            formHeader:"noooo",
            formTitle:"titlw",
            cardCheckType:cardCheckType.HOLD,
            additionalData:{
                Phone:usersStore.phone
            }
        }).then((re)=>{
            // console.log(re);
        }).catch((err)=>{
            // console.log(err);
        })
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
                if (Object.keys(res).length > 0 && res?.success) { usersStore.setAvatar(CDN_GETTER(108, res.name, 108)); setProfilereset(false); setProfilereset(true) };
                // console.log("avatar:", res,err);    
            })
        }).catch((err: any) => {
            Alert.alert("error: uploading")
        })
    }

    const [status,setStatus] = useState();
    if(usersStore.claim_id != "id")
    useEffect(()=>{
        fetch( "https://b2b.taxi.yandex.net/b2b/cargo/integration/v2/claims/info/?claim_id="+usersStore.claim_id,{
            method:"post",
            headers:{
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer AQAAAABbyFZXAAVM1VNZION7A0cqsZ69tYFESYc`,
                    'Connection': 'keep-alive',
                    'Accept-Encoding': 'gzip, deflate, br',
                    'Accept': '*/*',
                    'Accept-Language': 'ru/ru'
            },
            body:JSON.stringify({
                version: 1
            })
        }).then((res) => {return res.json()})
            .then((data) =>{
                    if(data.status == "performer_lookup" || data.status =="performer_found" || data.status =="pickuped" || data.satus == "delivered_finish" )
                        setStatus(data.status)
            })
    }, [])

    return (
        <SafeAreaView style={styles.profile_wrapper}>
            <View style={styles.profile}>
                <TouchableOpacity 
                onPress={()=>{
                    navigation.navigate("editprofile", {setAvatarAgain:setAvatarAgain})
                    clickhaptic()
                }}
                style={{
                    position: "absolute",
                    right: "20%",
                    top: "20%"
                }}>
                    <EditIcon
                    />
                </TouchableOpacity>
                <TouchableWithoutFeedback
                style={{
                    // ...Shadows.light,
                    position:"relative"
                }}>
                    <BorderProfile style={{
                        position:"absolute",
                        top:0
                    }} />
                    {(avatar || usersStore.avatar) ? <Image source={{ uri: avatar || usersStore.avatar || DEMO_PROFILE.avatar }} resizeMode="cover" style={styles.avatar} /> :
                    <ProfileIconsNew size={90} style={{
                        ...Shadows.regular
                    }} />}
                </TouchableWithoutFeedback>
                {/* <TouchableOpacity onPress={editName}> */}
                    <Text allowFontScaling={false} style={styles.name}>
                        {String(username) || DEMO_PROFILE.name}
                    </Text>
                {/* </TouchableOpacity> */}
                <Text allowFontScaling={false} style={styles.tel}>
                    {usersStore.phone || DEMO_PROFILE.tel}
                </Text>
            </View>
            <View style={styles.tools}>
                {/* <ButtonTT onPress={() => navigation.navigate("Bonus")}>
                    Бонусы
                </ButtonTT>
                <ButtonTT onPress={() => navigation.navigate("Home")}>
                    Предпочтения
                </ButtonTT> */}
                {
                    status ? 
                    <ButtonTT onPress={() => {
                            navigation.navigate("OrderFollow")
                    }}>
                        Мой заказ
                    </ButtonTT> :
                    <ButtonTT
                    color = "#98A0A9"
                    onPress={() => {
                            Vibration.vibrate()
                            Alert.alert("Нет активного заказа")
                    }}>
                        Мой заказ
                    </ButtonTT>
                }
                <ButtonTT 
                onPress={() => {
                    navigation.navigate("History")
                }}>
                    История заказов
                </ButtonTT>
                <ButtonTT color={Colors.red} onPress={logOut}>
                    Выход
                </ButtonTT>
                {/* <ButtonTT color={Colors.blue} onPress={addcard}>
                    addCard
                </ButtonTT> */}
            </View>
            <TouchableOpacity onPress={() => navigation.navigate("Home")} >
                <CloseIcon style={{
                    alignSelf: "flex-end",
                    marginRight: 20,
                    shadowColor: "#000",
                    shadowOffset: {
                        width: 0,
                        height: 0,
                    },
                    shadowOpacity: 0.24,
                    shadowRadius: 3.27,

                    elevation: 10,
                }} />
            </TouchableOpacity>
            {editnamestate && (
                <EditName setEditnamestate={setEditnameState} />
            )}
        </SafeAreaView>
    )
}
const styles = StyleSheet.create({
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
        fontSize: 20,
        fontWeight: "bold",
        color: Colors.darkBlue,
        marginTop: 15,
        marginBottom: 5
    },
    avatar: {
        width: 108,
        height: 108,
        borderWidth:2,
        // borderStyle:"solid",
        borderColor:"#e2e2e2",
        borderRadius: 68,
        overflow:"hidden",
        // elevation: 1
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
        fontFamily: Fonts.regular,
        fontSize: 25,
        marginVertical: 0,
        fontWeight: "700",
        color: Colors.darkBlue
    },
    btn: {
        marginVertical: 10
    }
})
export default Profile
