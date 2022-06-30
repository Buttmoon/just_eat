/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  ScrollView,
  View,
  Text,
  StatusBar,
  Dimensions,
  TextInput,
  KeyboardAvoidingView,
  Alert,
  TouchableOpacity,
  Linking
} from 'react-native';
import OTPInputView from '@twotalltotems/react-native-otp-input'
import { Ayes, Hello } from '../components';
import { NormalText, RegistrationBtn, RegistrationText } from "../styledComponents"
import { Colors, Fonts } from '../tools';
import { NavigationActions } from "react-navigation"
import CodeCounter from '../components/codeCounter';
import { IOClientPublic } from '../tools';
import DeviceInfo from 'react-native-device-info';
import { useStores } from '../models/rootStore';
import { number } from 'mobx-state-tree/dist/internal';
import CloseIcon from '../components/buttons/CloseIcon';
import BackIconTwo from '../components/buttons/backTwo';
import Infos from '../components/Infos';
import AnimatedLottieView from 'lottie-react-native';
import Animated, { interpolate, interpolateColor, interpolateColors, useAnimatedProps, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
// const AnimatedOTP  = Animated.createAnimatedComponent(OTPInputView);
// import Code from '../components/Code';
// const vm = globalAgent as any;
const seize = {
  width: Dimensions.get("screen").width / 5,
  height: Dimensions.get("screen").width / 5 - 10
}

const CodeVerification = ({ navigation }: any) => {
  const [seconds, setSeconds] =  useState(50);
  // const progress0 = useSharedValue(0);
  const [bordercolor, setBorderColor] = useState(Colors.lightBlue);
  const [errorstatus, setErrorstatus] = useState(false);
  // const otpstyleunder  = useAnimatedProps(()=>{
  //   let codeInputHighlightStyle = {
  //     borderColor: interpolateColors(progress0.value,{
  //       inputRange:[0,1],
  //       outputColorRange:[Colors.lightBlue ,Colors.scarletRed]
  //     }),
  //   }
  //   return { codeInputHighlightStyle };
  // })
  // const setProgress0 = (n:number)=>{
  //   progress0.value = withSpring(n)
  // }
  useEffect(()=>{
    setBorderColor(Colors.lightBlue)
    setErrorstatus(false)
    setcode("")
  }, [])
  const resend = ()=>{
          setSeconds(50)
          /* console.log("resend"); */
          let { phone, name } = navigation.state?.params || {name:"", phone:""};
          numberLogin(phone, name);
          resendState();
  }
  const numberLogin = (PhoneNum:string | number, username:string)=>{
    // console.log("call", "user.login",{type:"", phone:PhoneNum, username:username});
    try {
        IOClientPublic().emit("call", "user.login", {type:"", phone:PhoneNum, username:username}, (err:any, res:any)=>{
          if(err){
           Alert.alert("неправильный код OTP")
          
          } else {
            if(res && res?.success){
              navigation.navigate("CodeVerification", {phone:PhoneNum, name:username})
            } 
          }
        })
    } catch (error) {
      // console.log(error);
    }
      
  }
  useEffect(()=>{
    let int = setInterval(() => {
            if (seconds > 0) {
                setSeconds(seconds - 1);
            }
        }, 1000)
        return ()=> {
            clearInterval(int);
          };
    });  
  const resendState = ()=>{
    setBorderColor(Colors.lightBlue)
    setErrorstatus(false)
  }
  const { usersStore, favsStore } = useStores();
  let { phone, name } = navigation.state.params as any;
  const [code, setcode] = useState("");
  const verifyOtp = (code: string) => {
    DeviceInfo.getMacAddress().then((mac) => {
      let systemName = DeviceInfo.getSystemName();
      let uniqueId = DeviceInfo.getUniqueId();
      const _FP = `${systemName + uniqueId + mac}`;
      IOClientPublic().emit("call", "user.otp", { phone: phone , FP: _FP, code: code }, (err: any, res: any) => {
        if (err) {
          // Alert.alert("Неправильный код", "пробовать снова")
          // setProgress0(1)
          setBorderColor(Colors.scarletRed)
          setErrorstatus(true)
          setcode("")
        } else {
          if (res?.success) {
            if(res.avatar){
              usersStore.setAvatar(res.avatar)
            }
            usersStore.setName(name);
            usersStore.setPhone(phone);
            usersStore.setFingerPrint(_FP).then(() => {
              navigation.navigate("Home");
            });
          } else {
            // Alert.alert("Неправильный код", "пробовать снова")
            // setProgress0(1)
            setBorderColor(Colors.scarletRed)
            setErrorstatus(true)
            setcode("")
          }
        }
      })
    })
  }
  return (
    <ScrollView contentContainerStyle={styles.wrapper} scrollEnabled={false} keyboardDismissMode="interactive">
            <View style={{
        height: 24,
        flexDirection: "row",
        justifyContent: "space-between",
        position: "absolute",
        width: Dimensions.get("screen").width * .9,
        top: Dimensions.get("screen").height * 0.07,
        marginHorizontal: Dimensions.get("screen").width * 0.05
      }}>
        <TouchableOpacity style={{
          width:"auto",
          flexDirection:"row",
          flexWrap:"nowrap",
          justifyContent:"space-around",
          alignItems:"center"
        }} onPress={()=>{
          if(navigation.state?.params?.goback){
            navigation.navigate(navigation.state?.params?.goback)
          } else {
            navigation.navigate("Regup")
          }
          }}>
        <BackIconTwo fill={Colors.white} size={40} />
                <Text allowFontScaling={false} style={{
                  fontFamily:Fonts.bold,
                  color:"#fff",
                  fontSize:15,
                  fontWeight:"700"
                }}>
                    Назад
                </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => Alert.alert(
          "отправить отзыв",
          "Присылайте свои отзывы и ошибки telegram-боту под названием ,'PIMS'",
          [{
            text: "Cancel",
            onPress: () => null,
            style: "cancel"
          },
          {
            text: "посылать" as any,
            onPress: () => {
              let link = "https://t.me/LTDPIMSBOT";
              Linking.openURL(link)
            },
            style: "destructive"
          }]
        )}>
          <Infos />
        </TouchableOpacity>
      </View>
      <View style={styles.loginWrapper}>
      <AnimatedLottieView style={styles.Hello} source={require('../assets/animations/ayes.json')} autoPlay loop />
        <NormalText type='normal' position='left' style={{
          fontWeight:"600",
          marginLeft:"6%"
        }}>
          Введите код, который мы отправили на указанный номер
        </NormalText>
        {/* <Code code={'0000'} /> */}

        <OTPInputView
          editable={true}
          style={{ width: "90%", height: 80 }}
          pinCount={4}
          placeholderTextColor="#fff"
          onFocus={()=>{
            // console.log("im happy");
          }}
          placeholderCharacter=""
          selectionColor="#ccc"
          code={code} //You can supply this prop or not. The component will be used as a controlled / uncontrolled component respectively.
          onCodeChanged={code => { setcode(code) }}
          autoFocusOnLoad
          keyboardAppearance="dark"
          codeInputFieldStyle={{
            ...styles.underlineStyleBase,
            borderColor:bordercolor,
            fontWeight:"800"
          }}
          onCodeFilled={(code => {
            // console.log(`Code is ${code}, you are good to go!`)
            verifyOtp(code)
          })}
        />
        
        <CodeCounter count={seconds} errorstatus={errorstatus} resend={resend} back={()=>navigation.goBack()} />
        <View style={{
          height: 150,
          width: "100%"
        }}>
        </View>
        <RegistrationBtn theme="blue" onPress={() => { verifyOtp(code) }}>
          <RegistrationText>
            Продолжить
          </RegistrationText>
        </RegistrationBtn>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Colors.darkBlue,
    flex: 1,
    justifyContent: "flex-end"
  },

  loginWrapper: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: Dimensions.get("screen").height * .1
  },
  Hello: {
    alignSelf: "flex-start",
    height:100,
    transform:[{
      rotate:"1.1deg"
    }],
    marginLeft: 4,
    marginBottom: -5,
    zIndex: -1
  },
  borderStyleBase: {
    width: seize.width,
    height: seize.height
  },

  borderStyleHighLighted: {
    borderColor: "#03DAC6",
  },

  underlineStyleBase: {
    width: seize.width,
    height: seize.height,
    // borderColor: "#779CC6",
    borderWidth: 1,
    borderRadius: 24,
    marginHorizontal: seize.width / 20,
  },

  underlineStyleHighLighted: {
    // borderColor: "#03DAC6",
  },
});

export { CodeVerification };