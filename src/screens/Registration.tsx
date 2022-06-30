
import React, { Suspense, useEffect, useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  ScrollView,
  View,
  Text,
  StatusBar,
  Dimensions,
  TouchableOpacity,
  Pressable,
  Linking,
} from 'react-native';

import { Hello } from '../components';
import { NormalText, RegistrationBtn, RegistrationText } from "../styledComponents"
import { Colors, Fonts, IOClientPublic, LoadData, makeid } from '../tools';
import { NavigationActions } from "react-navigation"
import AnimatedLottieView from 'lottie-react-native';
import ReText from '../components/ReText';
import Animated, { color, Extrapolate, interpolate, interpolateNode, useAnimatedStyle, useDerivedValue, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { useStores } from '../models/rootStore';
import HelloText from '../components/TextSvgs/Hello';
import Next from '../components/buttons/Next';
import PimsTextLogo from '../components/registration/PimsTextLogo';
import _, { orderBy } from 'lodash';
// const vm = globalAgent as any;
const { width, height } = Dimensions.get("screen");
const Home = ({ navigation }: any) => {
  // console.log(navigation);
  const {ShopsStore} = useStores();
  const hellotext = "Привет, это PIMS!";
  const progress = useSharedValue(0);
  let max = hellotext.length;
  const stores = useStores(); const { usersStore } = stores;
  const formatedText = useDerivedValue(() => hellotext.substring(0, progress.value))
  const [ShowsignUp, setShowsignUp] = useState(false)
  const scaling = useDerivedValue(() => ShowsignUp ? withSpring(1, {
    stiffness: 300
  }) : withSpring(0, {
    stiffness: 300
  }));
  const scale = useAnimatedStyle(() => {
    return {
      transform: [{
        scale: interpolate(scaling.value, [0, 1], [.95, 1], Extrapolate.CLAMP)
      }]
    }
  })
  const checkDevice = () => {
    if (usersStore?.fingerPrint) {
      IOClientPublic().emit("call", "user.check", { FP: usersStore.fingerPrint }, (err: any, res: any) => {

        if (err) {
          // console.log("err:", err)
          setShowsignUp(true)

        } else {
          // console.log("res:", res)
          if (res?.success) {
            let loader = new LoadData(stores);
            loader.load().finally(() => {
              console.log("loading....");
              setTimeout(() => {
                navigation.navigate("Home");
              }, 1000)
            })

          } else {
            // Alert.alert("oops", "сначала попробуйте войти в систему.")
            setShowsignUp(true)
          }
        }
      })
    } else {
      setShowsignUp(true)

    }
  }
  var interva: NodeJS.Immediate;
  // pims://pr?uid=100002

  useEffect(() => {
    let tim = setTimeout(() => checkDevice(), 1000)
    progress.value = withTiming(max, {
      duration: 3000
    })
    Linking.getInitialURL().then((url) => {
      if (url && url.search("pr") != -1) {
        let _url = _.chain(url)
          .replace(/^.+\?/, '')
          .split('&') // ["a=b454","c=dhjjh","f=g6hksdfjlksd"]
          .map(_.partial(_.split, _ as any, '=', 2 as any)) // [["a","b454"],["c","dhjjh"],["f","g6hksdfjlksd"]]
          .fromPairs() // {"a":"b454","c":"dhjjh","f":"g6hksdfjlksd"}
          .value()
        if (_url && _url.uid) {
          navigation.navigate("Home", {
            OPEN: "panel", STATE: makeid(9), payload: {
              product_id: _url.uid
            }
          })
        }
      }
    });
    interva = setImmediate(() => {
      progress.value = 0;
      progress.value = withTiming(max, {
        duration: 3000
      })
    })
    return () => (clearImmediate(interva), clearTimeout(tim))
  }, [])


  return !ShowsignUp ?
    (
      <Pressable
        onPress={() => setShowsignUp(true)}
        style={{
          flex: 1,
          backgroundColor: Colors.darkBlue,
          justifyContent: "center",
          alignContent: "center"
        }}>
        <PimsTextLogo />
      </Pressable>
    )
    :
    (
      <View style={styles.wrapper}>
        <TouchableOpacity style={{
          marginLeft: 20
        }} onPress={() => navigation.navigate("Home")}>
          <Next />
        </TouchableOpacity>
        <View style={styles.loginWrapper}>
          <StatusBar barStyle={'light-content'} />
          {/* <Hello style={styles.Hello}/> */}
          <AnimatedLottieView style={styles.Hello} source={require('../assets/animations/ayes.json')} autoPlay loop />
          {/* <ReText text={formatedText} style={styles.hellotext} /> */}
          <HelloText
            size={260}
            style={{
              marginVertical: -60,
              marginLeft: 10
            }} />
          <Animated.View style={[{
            height: "30%"
          }, scale]}>
            <RegistrationBtn  theme="blue" onPress={() => navigation.navigate("Regup")}>
              <RegistrationText allowFontScaling={false}>
                Авторизация
              </RegistrationText>
            </RegistrationBtn>
            <TouchableOpacity style={{
              marginTop: height * .08
            }}>
              <NormalText
              allowFontScaling={false}
              style={{
                marginVertical: 10,
                fontWeight: "600",
              }} type="small" position="center">
                Условия пользовательского соглашения
              </NormalText>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>
    );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Colors.darkBlue,
    flex: 1,
    justifyContent: "flex-start",
    paddingBottom: height * .1,
    paddingTop: height * .07
  },
  loginWrapper: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-around",
    alignItems: "flex-start",
    alignSelf: "center",
    position: "absolute",
    // bottom:height*.14,
    bottom: 100,
  },
  Hello: {
    // backgroundColor:'#ccc',
    width: 300,
    height: 100,
    marginBottom: -40,
    transform: [{
      rotate: '1.2deg',
    }],
    alignSelf: "flex-start",
    // marginLeft: ".5%",
  },
  hellotext: {
    fontFamily: Fonts.bold,
    fontSize: 60,
    textAlign: "center",
    color: "#fff",
    alignSelf: "center",
    height: "auto",
    width: width * .8,
    minHeight: 200,
    textAlignVertical: "center",
    paddingVertical: 0
  }
});

export default Home;
