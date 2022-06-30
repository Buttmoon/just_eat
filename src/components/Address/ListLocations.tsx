import { View, Text, StyleSheet, Image, Pressable, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Colors, Fonts, togglehaptic, UNITS } from '../../tools'
import { LocationPr, LocationSlogan, _DemoListLocations } from './demodata'
import SelectButton from './SelectButton'
import { Slogans } from '../../models/Address/Address'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import { useStores } from '../../models/rootStore'
import { ShopType } from '../../models/shops/Shop'
import { onSnapshot } from 'mobx-state-tree'
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import Geolocation from "@react-native-community/geolocation";

interface propsDistance {
  cords?: string,
  location?: any,
  id:string|undefined
}
const Distance = ({ id, cords, location }: propsDistance) => {
  const [_distance, setDistance] = useState("---");
  const { usersStore, ShopsStore } = useStores()
  let _cords = cords?.split(",")[0] ? cords?.split(",") : [location?.latitude, location?.longitude];
  async function getDistance(_location:{
    latitude?:string,
    longitude?:string
  }){
    if(_location?.latitude && _location?.longitude){
      // fetch(`https://api.s1-pimstea.ru/table/v1/driving/${_cords[1]},${_cords[0]};${_location?.longitude},${_location?.latitude}?annotations=distance`).then((data) => {
      fetch(`https://metrix.s1-pimstea.ru/table/v1/driving/${_cords[1]},${_cords[0]};${_location?.longitude},${_location?.latitude}?annotations=distance`).then((data) => {
      return data.json()
      }).then((body) => {
        console.log("List Loacation body: ",body)
        console.log("List Loacation body.code: ",body.code)
        if (body?.code == "Ok") {
          console.log("List Loacation ok: ",body)
          if (body.distances[0][1]) {
            ShopsStore.changeDistance(id, String(body.distances[0][1]))
            setDistance((s) => {
              return Number(body.distances[0][1]) > 1000 ? (Number(body.distances[0][1]) / 1000).toFixed(0) + LocationSlogan.kilo : Number(body.distances[0][1]).toFixed(0) + LocationSlogan.metres
            })
          } else {
            ShopsStore.changeDistance(id, String(body.distances[0][0]))
            setDistance((s) => {
              return Number(body.distances[0][0]) > 1000 ? (Number(body.distances[0][0]) / 1000).toFixed(0) + LocationSlogan.kilo : Number(body.distances[0][0]).toFixed(0) + LocationSlogan.metres
            })
          }
        } else {
          console.log('List Loacation not ok: ',body)
          ShopsStore.changeDistance(id, "---")
          setDistance("--" + LocationSlogan.metres)
        }
      });
    } else {
      fetch(`https://metrix.s1-pimstea.ru/table/v1/driving/${_cords[1]},${_cords[0]};${location?.longitude},${location?.latitude}?annotations=distance`).then((data) => {
        return data.json()
      }).then((body) => {
         console.log("List Loacation second body.code: ",body.code);
        if (body?.code == "Ok") {
          // console.log(body.distances, `${_cords[1]},${_cords[0]};${location?.longitude},${location?.latitude}`);
          if (body.distances[0][1]) {
            ShopsStore.changeDistance(id, String(body.distances[0][1]))
            setDistance((s) => {
              return Number(body.distances[0][1]) > 1000 ? (Number(body.distances[0][1]) / 1000).toFixed(0) + LocationSlogan.kilo : Number(body.distances[0][1]).toFixed(0) + LocationSlogan.metres
            })
          } else {
            ShopsStore.changeDistance(id, String(body.distances[0][0]))
            setDistance((s) => {
              return Number(body.distances[0][0]) > 1000 ? (Number(body.distances[0][0]) / 1000).toFixed(0) + LocationSlogan.kilo : Number(body.distances[0][0]).toFixed(0) + LocationSlogan.metres
            })
          }
        } else {
          ShopsStore.changeDistance(id, "---")
          setDistance("--" + LocationSlogan.metres)
        }
      });
    }
  }
  useEffect(() => {
    getDistance({})
    const dispatch = onSnapshot(usersStore, (snap)=>{
      if(snap.cords.lon){
        getDistance({
          longitude:snap.cords.lon || "",
          latitude:snap.cords.lat || ""
        })
      }
    })
    return ()=>dispatch()
  }, [])

  return (
    <Text allowFontScaling={false} style={{
      fontFamily: Fonts.regular,
      fontSize: 12,
      fontWeight: "600",
      color: Colors.gray,
      paddingBottom: 10
    }}>
      {_distance}
    </Text>
  )
}

type Props = {

}
type PropsLocation = {
  l?: ShopType,
  location?: any
}
const Location = ({ l, location, ...props }: PropsLocation) => {
  const { ShopsStore } = useStores()
  const [active, setActive] = useState<boolean>(!!l?.status);
  const progres = useSharedValue(0);
  const scale = useAnimatedStyle(() => {
    return {
      transform: [{
        scale: interpolate(progres.value, [0, 1], [1, .98], Extrapolate.CLAMP)
      }]
    }
  })
  console.log("List Loacation shopsstore: ",ShopsStore.list[0]);
  useEffect(() => {
    const dispose = onSnapshot(ShopsStore, (snap) => {
      let found = snap.list.find(e => e.id == l?.id);
      setActive(!!found?.status)
    })
    return () => dispose();
  }, [])
  const setProgress = (n: number) => {
    progres.value = withSpring(n, {
      stiffness: 250
    })
  }
  const changeStatus = () => {
    // setActive(s => {
    //   ShopsStore.changeStatus(String(l ? l.id : ""), !s);
    //   return !s;
    // })
    ShopsStore.changeStatus(String(l ? l.id : ""), !active);
    togglehaptic()
  }
  return (
    <Animated.View
      onTouchStart={() => setProgress(1)}
      onTouchEnd={() => setProgress(0)}
      style={[{
        height: 96,
        // width: "100%",
        marginHorizontal: 16,
        flexDirection: "row",
        // justifyContent: "space-around",
        alignItems: "center",
        marginVertical: 10,
        backgroundColor: "#fff",
        borderRadius: 24,
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 0,
        },
        shadowOpacity: .06,
        shadowRadius: 9,
        elevation: 10,
      }, scale]}>
      <SelectButton
        setActive={changeStatus}
        style={{
          // backgroundColor: "#e2e2e2",
          // padding: 5,
          marginHorizontal: 10
        }}
        status={active} id={l?.id} />
      <TouchableWithoutFeedback
        onPress={changeStatus}
      >
        <Image
          style={{
            // flex:.5,
            height: 64,
            width: 64,
            borderRadius: 8,
            overflow: "hidden",
            marginHorizontal: 10
          }}
          resizeMode="cover"
          source={{
            uri: l?.image as string
          }} />
      </TouchableWithoutFeedback>
      <Pressable
        onPress={changeStatus}
        style={{
          flexDirection: "column",
          flex: 1,
          paddingLeft: 5
        }}>
        <Distance id={l?.id} cords={l?.cordinations || ""} location={location} />
        <Text allowFontScaling={false}
          style={{
            fontFamily: Fonts.regular,
            fontWeight: "800",
            fontSize: 16,
            color: "#000"
          }}
        >
          {l?.location}
        </Text>
        <Text allowFontScaling={false} style={{
          fontFamily: Fonts.regular,
          fontSize: 12,
          fontWeight: "600",
          paddingTop: 2,
          color: Colors.gray
        }}>
          {l?.open + " - " + l?.colse}
        </Text>
      </Pressable>
    </Animated.View>
  )
}
const ListLocations = (props: Props) => {
  const { usersStore, ConfigsStore } = useStores()
  const { ShopsStore } = useStores()
  const [__list, setList] = useState(ShopsStore.ListShops())
  const [location, setPosition] = useState(usersStore.cords.lon ? {latitude:usersStore.cords.lat,longitude: usersStore.cords.lon} : {} as any)
  // useEffect(() => {
  //   // console.log(ShopsStore.ListShops());
  //   const dispatch = onSnapshot(ShopsStore, (snap)=>{
  //     setList(ShopsStore.ListShops())
  //   })
  //   function getPosition() {
  //     Geolocation.getCurrentPosition((info: any) => {
  //       setPosition(info.coords)
  //         if(info?.coords?.latitude){
  //           usersStore.setCords({
  //             lat:String(info?.coords?.latitude) as string,
  //             lon:String(info?.coords?.longitude) as string 
  //           })
  //         }
  //     }, (err) => {
  //       Geolocation.requestAuthorization()
  //     });
  //   }
  //   getPosition()
  //   return ()=>dispatch()
  // }, [])

  return (
    <Animated.View style={styles.wrapper}>
      <Animated.ScrollView style={{
        width: "100%",
        // height: 999,
        // backgroundColor:"#ccc",
        position: "relative"
      }}
        contentContainerStyle={{
          paddingHorizontal: 0,
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "center",
          marginBottom: 75
        }}
        bounces={false}
        // stickyHeaderIndices={[0]}
        horizontal={false}
        showsVerticalScrollIndicator={false}
        automaticallyAdjustContentInsets
        contentInsetAdjustmentBehavior={"automatic"}
      >
        {
          (__list ?__list: []).map((D:any, i:number) => {
            return (<Location location={location} key={i} l={D} />)
          })
        }
      </Animated.ScrollView>
    </Animated.View>
  )
}
const styles = StyleSheet.create({
  wrapper: {
    position: "relative",
    width: "100%",
    height: "100%",
    // paddingHorizontal: 20,
    // backgroundColor:"#ccc"
  },
  header: {
    width: "100%",
    paddingVertical: 10,
  },
  headerTitle: {
    fontFamily: Fonts.bold,
    fontWeight: "700",
    fontSize: 21
  }
})
export default ListLocations