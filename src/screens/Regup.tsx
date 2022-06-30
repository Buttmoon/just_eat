
import React, { useEffect, useRef, useState } from 'react';
import {
  // SafeAreaView,
  StyleSheet,
  // ScrollView,
  View,
  // Text,
  // StatusBar,
  Dimensions,
  TouchableOpacity,
  KeyboardAvoidingView,
  Alert,
  Linking,
  TextInput
  // Touchable,
} from 'react-native';
import DeviceInfo from 'react-native-device-info';
import appleAuth, { AppleButton } from '@invertase/react-native-apple-authentication';
import jwt_decode from "jwt-decode"
//import { TouchableOpacity } from 'react-native';
// import {
//   Header,
//   LearnMoreLinks,
//   // Colors,
//   DebugInstructions,
//   ReloadInstructions,
// } from 'react-native/Libraries/NewAppScreen';
import { Hello, Ayes } from '../components';
import Next from '../components/buttons/Next';
import Infos from '../components/Infos';
import { CustomInput, NormalText, NormalTextName, RegistrationBtn, RegistrationText } from "../styledComponents"
import { Colors, Fonts } from '../tools';
import { IOClientPublic } from '../tools';
import { ScrollView } from 'react-native-gesture-handler';
import { useStores } from '../models/rootStore';
import VKLogin from 'react-native-vkontakte-login';
import Animated, { color, interpolateColor, useAnimatedProps, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import AnimatedLottieView from 'lottie-react-native';
import AppleButtonSvg from '../components/sign_buttons/AppleButton';
import SmsButtonSvg from '../components/sign_buttons/SmsButtonSvg';
const { width, height } = Dimensions.get("screen")
const _env = { VKAPPID: "8011255" };
// const AnimatedInput = Animated.createAnimatedComponent(CustomInput);
const AnimatedInput = Animated.createAnimatedComponent(TextInput);
const Regup = ({ navigation }: any) => {
  // let _client = new Client().public();
  const { usersStore, reset } = useStores()
  const [PhoneNum, setPhoneNum] = useState("");
  const [username, setUsername] = useState("");
  const progress0 = useSharedValue(0)
  const progress1 = useSharedValue(0)
  // const phoneref = useRef<Animated>(null)
  const props0 = useAnimatedProps(() => {
    let selectionColor = interpolateColor(progress0.value, [0, 1], ["#779CC6", Colors.red]) as any
    let placeholderTextColor = interpolateColor(progress0.value, [0, 1], ["#779CC6", Colors.red]) as any
    return {
      selectionColor,
      placeholderTextColor
    }
  })
  useEffect(() => {
    // onCredentialRevoked returns a function that will remove the event listener. useEffect will call this function when the component unmounts
    return appleAuth.onCredentialRevoked(async () => {
      // console.warn();
      Alert.alert('If this function executes, User Credentials have been Revoked')
    });
  }, []);
  async function onAppleButtonPress() {
    // performs login request
    try {
      // if (!username) return (setProgress0(1),  Alert.alert("пожалуйста, заполните свое имя", "это только для целей аутентификации, мы не собираем данные"))
      // if (!PhoneNum) return setProgress1(1)
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
      })

      // get current authentication state for user
      // /!\ This method must be tested on a real device. On the iOS simulator it always throws an error.
      const credentialState = await appleAuth.getCredentialStateForUser(appleAuthRequestResponse.user);

      // use credentialState response to ensure the user is authenticated
      if (credentialState === appleAuth.State.AUTHORIZED) {
        // console.log(appleAuthRequestResponse);

        // other fields are available, but full name is not
        const { email, email_verified, is_private_email, sub }: any = jwt_decode(appleAuthRequestResponse.identityToken as any);
        vkConfirm({
          name: email ? email.split("@")[0] : "Неизвестный",
          vk_id: appleAuthRequestResponse.user,
          vk_token: appleAuthRequestResponse.identityToken
        })
      }
    } catch (error) {
      return Alert.alert("произошла ошибка");
    }
  }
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
  // const vklogin = async () => {
  //   try {
  //     if (!username) return setProgress0(1)
  //     if (!PhoneNum) return setProgress1(1)
  //     VKLogin.initialize(_env.VKAPPID);
  //     const auth = await VKLogin.login(['photos', 'email']);
  //     if (auth.access_token) {
  //       vkConfirm({
  //         vk_id:auth.user_id,
  //         vk_token:auth.access_token
  //       })
  //       // navigation.navigate("Home")
  //     }
  //   } catch (error) {
  //     console.log(JSON.stringify(error))
  //   }
  // }
  const vkConfirm = (payload: any) => {
    DeviceInfo.getMacAddress().then((mac) => {
      let systemName = DeviceInfo.getSystemName();
      let uniqueId = DeviceInfo.getUniqueId();
      const _FP = `${systemName + uniqueId + mac}`;
      IOClientPublic().emit(
        "call",
        "user.login",
        { type: "apple", vk_id: payload.vk_id, FP: _FP, vk_token: payload.vk_token },
        (err: any, res: any) => {
          if (err || !res.status) return Alert.alert("oops", "свяжитесь с модераторами для получения дополнительной информации")
          usersStore.setName(payload?.name)
          usersStore.setPhone(String(res.result?.phone))
          usersStore.setFingerPrint(_FP)
          navigation.navigate("Home")
        })
    })

  }

  const checkDevice = () => {
    // if (usersStore?.fingerPrint) {
    //   IOClientPublic().emit("call", "user.check", { phone: usersStore.phone, FP: usersStore.fingerPrint }, (err: any, res: any) => {
    //     if (err) {
    //       // console.log("err:", err)
    //     } else {
    //       // res?.success ? console.log("res:", res): console.log("res:", res,{ phone: usersStore.phone, FP: usersStore.fingerPrint });
    //       if (res?.success) {
    //         navigation.navigate("Home");
    //       } else {
    //         // Alert.alert("oops", "сначала попробуйте войти в систему.")
    //       }
    //     }
    //   })
    // 
  }
  // checkDevice()
  let numberphoneref = useRef<TextInput  | any>(null)
  const numberLogin = () => {
    // console.log("call", "user.login",{type:"", phone:PhoneNum, username:username});
    if (PhoneNum.replace(/[^0-9]/g, "") == "79999990000" && username == "Review") {
        const _FP = `0000000000000000000000000`;
        usersStore.setName(username);
        usersStore.setPhone(PhoneNum);
        usersStore.setFingerPrint(_FP).then(() => {
          navigation.navigate("Home");
        });
  }
  else {
      try {
        IOClientPublic().emit("call", "user.login", { type: "", phone: PhoneNum, username: username }, (err: any, res: any) => {
          if (err) {
            // console.log("err:", err);
          } else {
            // console.log("res:", res)
            if (res) {
              navigation.navigate("CodeVerification", { phone: PhoneNum, name: username })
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
  return (
    <ScrollView
      keyboardDismissMode="interactive"
      keyboardShouldPersistTaps="never"
      scrollEnabled={false}
      contentContainerStyle={styles.wrapper}>
      <View style={{
        height: 24,
        flexDirection: "row",
        justifyContent: "space-between",
        position: "absolute",
        width: Dimensions.get("screen").width * .9,
        top: Dimensions.get("screen").height * 0.07,
        marginHorizontal: Dimensions.get("screen").width * 0.05
      }}>
        <TouchableOpacity onPress={() => navigation.navigate("Home")}>
          <Next />
        </TouchableOpacity>
        {/* <TouchableOpacity onPress={() => Alert.alert(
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
        </TouchableOpacity> */}
      </View>
      <KeyboardAvoidingView enabled keyboardVerticalOffset={-Dimensions.get("screen").height * .20} style={styles.KeyboardAvoidingView} behavior="position">
        <Animated.View style={styles.loginWrapper}>
          {/* <Ayes style={styles.Hello} /> */}
          <AnimatedLottieView style={styles.Hello} source={require('../assets/animations/ayes.json')} autoPlay loop />
          <NormalTextName>
            Как вас зовут
          </NormalTextName>
          <AnimatedInput
            returnKeyType={"next"}
            // placeholderTextColor={"#779CC6"}
            accessibilityIgnoresInvertColors
            style={{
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
              color: "#fff"
            }}
            autoComplete="name"
            placeholder="Имя пользователя" textContentType="username"
            // animatedProps={props0}
            selectionColor={"#779CC6"}
            placeholderTextColor={"#779CC6"}
            onChangeText={(text) => setUsername(text)}
            maxLength={25}
            // selectionColor={Colors.lightBlue}
            onSubmitEditing={() => {
              numberphoneref.current?.focus();
              setPhoneNum("+7 ")
            }}
            enablesReturnKeyAutomatically
          />
          <NormalTextName>
            Введите номер телефона
          </NormalTextName>
          <AnimatedInput
            onPressIn={(e)=>onTextChange("+7")}
            onChangeText={(text) => onTextChange(text)}
            // onChange={(text:string) => onTextChange(text)}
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
            style={{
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
              color: "#fff"
            }}
            
            placeholder="+7 (___) ___-____"
            //placeholder="+7"
            onSubmitEditing={numberLogin}
          />
          <RegistrationBtn onPress={numberLogin}>
            <RegistrationText>
              Войти по SMS
            </RegistrationText>
          </RegistrationBtn>
          {/* <SmsButtonSvg size={width}  onPress={numberLogin} /> */}
          {/* <NormalText>
          или
        </NormalText> */}
          {/* <RegistrationBtn theme="blue" onPress={vklogin}>
          <RegistrationText>
            Войти через VK connect
          </RegistrationText>
        </RegistrationBtn> */}
          { /* <AppleButton
        buttonStyle={AppleButton.Style.WHITE}
        buttonType={AppleButton.Type.SIGN_IN}
        style={{
          width: width*.9, // You must specify a width
          height: height/13, // You must specify a height
          borderRadius:(width-20)*.09,
          overflow: 'hidden',
        }}
        onPress={() => onAppleButtonPress()}
      /> */}
          {/* <AppleButtonSvg size={330} onPress={() => onAppleButtonPress()} /> */}
          {/* <TouchableOpacity onPress={reset}>
          <NormalText type="small" position="center">
            Условия пользовательского соглашения
          </NormalText>
        </TouchableOpacity> */}
          <TouchableOpacity style={{
            marginTop: height * .088
          }}>
            <NormalText style={{
              marginVertical: 10,
              fontWeight: "600",
            }} type="small" position="center">
              Условия пользовательского соглашения
            </NormalText>
          </TouchableOpacity>
        </Animated.View>
      </KeyboardAvoidingView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Colors.darkBlue,
    flex: 1,
    justifyContent: "flex-end"
  },
  KeyboardAvoidingView: {
    // flex: 1,
    // alignItems: "center",
    // height: Dimensions.get("screen").height / 10,
    // backgroundColor: "#fff",
    paddingBottom: 30
  },
  loginWrapper: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: Dimensions.get("screen").height * .01,
    marginVertical: 10
  },
  Hello: {
    alignSelf: "flex-start",
    height: 100,
    transform: [{
      rotate: "1.1deg"
    }],
    marginLeft: 1,
    marginBottom: -5,
    zIndex: -1
  }
});

export default Regup;
// function jwt_decode(identityToken: string | null): { email: any; email_verified: any; is_private_email: any; sub: any; } {
//   throw new Error('Function not implemented.');
// }

