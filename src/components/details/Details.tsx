import React, { useEffect, useRef, useState, useMemo } from 'react'
import { View, SafeAreaView, Text, Image, StyleSheet, TouchableOpacity, Dimensions, ScrollView, NativeSyntheticEvent, NativeScrollEvent, TouchableWithoutFeedback, Pressable } from 'react-native'
// import {PickerIOS, Picker, PickerProps, PickerItemProps }  from "@react-native-picker/picker"
// import { ScrollView,  } from 'react-native-gesture-handler';
import BackIcon from '../buttons/BackIcon';
import FavedIcon from '../buttons/FavedIcon';
import FavIcon from '../buttons/FavIcon';
import { clickhaptic, Colors, Fonts, generateUUID } from '../../tools';
import PlusIcon from '../buttons/PlusIcon';
import Addons from '../details/Addons';
import Basket from '../basket';
import Picker from '../Picker';
import { useStores } from '../../models/rootStore';

import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { SharedElement } from 'react-navigation-shared-element';
// import AddFav from '../buttons/AddFav';
import { onSnapshot } from 'mobx-state-tree';
import HeartIcon from '../HeartIcon';
import { RadioButton, Checkbox } from 'react-native-paper';
import { formatter } from "../../tools"
import AnimatedCheckbox from 'react-native-checkbox-reanimated';
import { ListOptionsAdaptive } from './listOptions';
import LikeButton from '../buttons/LikeButton';
import { ReactNativeDraggablePanelRef } from 'react-native-draggable-panel/dist/DraggablePanel';
import CloseIcon from '../buttons/CloseIcon';
interface Props {
  params: any,
  navigation: any,
  scrollY: Animated.SharedValue<number>,
  refpanel: React.RefObject<ReactNativeDraggablePanelRef>
}
const wait = (timeout: number) => {
  return new Promise(resolve => setTimeout(resolve, timeout));
}
export const ListOptions = [

  {
    maxselect: 1,
    id: 9813,
    title: "Исполнение",
    subtitle:"Выберите обязательно 1 пункт",
    list: [
      {
        id: 98130,
        option: "Холодный",
        price: 0
      },
      {
        id: 98131,
        option: "Горячий",
        price: 0
      }
    ]
  },
  {
    maxselect: 4,
    id: 9814,
    title: "Дополнительные ингридиенты",
    subtitle:"Выберите до 4",
    list: [
      {
        id: 981410,
        option: "CREM COCONUT",
        price: 100
      },
      {
        id: 981411,
        option: "CREAM SALTY",
        price: 100
      },
      {
        id: 981412,
        option: "STRAWBERRY",
        price: 100
      },
      {
        id: 981413,
        option: "BLUEBERRY",
        price: 100
      },
      {
        id: 981414,
        option: "TAPIOCA",
        price: 100
      },
      {
        id: 981415,
        option: "LYCHEE",
        price: 100
      },
      {
        id: 981416,
        option: "MANGO",
        price: 100
      },
      {
        id: 981417,
        option: "PASSION FRUIT",
        price: 100
      },
      {
        id: 981418,
        option: "PINEAPPLE",
        price: 100
      },
      {
        id: 981419,
        option: "FRUIT PUREE",
        price: 70
      },
    ]
  }
]
const { width, height } = Dimensions.get("screen")
const Detail = ({ refpanel , params, navigation, scrollY }: Props) => {
  const _item = params;
  const { ordersStore, favsStore, AddonsStore, OptionsStore } = useStores();
  const [item, setItem] = useState<any>(_item);
  const [optiontotal, setoptiontotal] = useState<number>(0);
  // console.log(item);
  const [OPTIONS, setOPTIONS] = useState<any>([]);

  const preOrder = (id: number, name: string) => {
    try {
      if (item) {

        clickhaptic()
        let _preOrder = {
          id: generateUUID(),
          product_id: Number(id),
          img: item.uri as string || item.img as string,
          name: item.name,
          count: 1,
          price: String(Number(selectedValue?.price?.replace(/[^0-9]/g, '')) + optiontotal),
          options: OPTIONS
        }
        // console.log(OPTIONS);
        ordersStore.customOrder(_preOrder).then(() => {
        }).catch((err) => {
          // console.log(err);
        })
      }
      // console.log(_card);
    } catch (error) {
      // console.log(error);
    }
  }

  const [selectedValue, setSelectedValue] = useState(item?.prices[0]);
  const [faved, setfaved] = useState(false);
  const scroller = useRef<ScrollView>(null)


  const progress = useSharedValue(0);
  const handlescroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    let y = event.nativeEvent.contentOffset.y
    if (y <= 0) progress.value = withSpring(0)
    if (y > 5) progress.value = withSpring(1)
  }
  const animation = useAnimatedStyle(() => ({
    transform: [{
      scaleY: interpolate(progress.value, [0, 1], [1, 0], Extrapolate.CLAMP)
    }]
  }))
  const __headerHeight = height * .1;
  const animation1 = useAnimatedStyle(() => ({
    height: interpolate(progress.value, [0, 1], [__headerHeight, 40], Extrapolate.CLAMP),
    opacity: interpolate(progress.value, [0, 1], [1, .8], Extrapolate.CLAMP)
  }))
  // useEffect(() => {
  //   let id = String(_item?.product_id).match(/[0-9]{6}/g) ?
  //     String(_item?.product_id).match(/[0-9]{6}/g) :
  //     String(_item?.id).match(/[0-9]{6}/g);

  //   let exist = favsStore.check({ product_id: String(id) });
  //   setfaved(!!exist)
  //   let dispose = onSnapshot(favsStore, (snap) => {
  //     let exist = snap.list?.findIndex(e => e.product_id == _item?.id) !== -1;
  //     setfaved(exist)
  //   })
  //   return () => dispose()
  // }, [])
  const headerAnimation = useAnimatedStyle(() => {
    let initial = height * .25;
    let condition = height * .35;
    let snapto = 170;
    return {
      marginTop: interpolate(scrollY.value - 10, [0, condition], [initial, snapto], Extrapolate.CLAMP)
    }
  })

  useEffect(() => {
    let __total = OptionsStore.totalByid(item?.product_id || "null");
    let __setedOPTIONS = OptionsStore.list?.filter(s => s.product_id == item.product_id)
    setoptiontotal(__total)
    setOPTIONS(__setedOPTIONS.map(e => ({
      name: e.name,
      price: e.price
    })))
    let dispose = onSnapshot(OptionsStore, (snap) => {
      let __total = OptionsStore.totalByid(item?.product_id || "null");
      let __setedOPTIONS = snap.list.filter(s => s.product_id == item.product_id)
      setOPTIONS(__setedOPTIONS.map(e => ({
        name: e.name,
        price: e.price
      })))
      setoptiontotal(__total)
    })
    return () => dispose()
  }, [])
  return (
    <Animated.View style={[styles.details, headerAnimation]}>
      {/* <Image source={{ uri: item?.uri || item?.img }} resizeMode="cover" resizeMethod='auto' style={styles.img} /> */}
      {/* <View style={styles.header_btns}>
        <LikeButton _item={_item}  />
      </View> */}
      <Animated.View style={[{
        width: "100%",
        position: "absolute",
        top: 10,
        // zIndex:1,
        backgroundColor: "#F1F6FA",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
      }, headerAnimation]}>
        <Animated.Image source={{ uri: _item?.uri || _item?.img }}
          style={[{
            width: width,
            flex: 1,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
          }]} />

        <View style={{
          height: 200,
          // width:"100%",
          position: "absolute",
          top: 15,
          right: 10,
          zIndex: 999
        }}>
          <LikeButton _item={_item} />
        </View>
        <Animated.Text style={[{
          position: "absolute",
          top: 10,
          alignSelf: "center",
          fontFamily: Fonts.regular,
          fontSize: 30,
          // shadowColor: "#000",
          // shadowOffset: {
          //     width: 0,
          //     height: 1,
          // },
          // shadowOpacity: 0.18,
          // shadowRadius: 1.00,

          // elevation: 1,
        }]}>
          {_item.name}
        </Animated.Text>
        <TouchableOpacity style={{
          height: 200,
          // width:"100%",
          position: "absolute",
          top: 10,
          left: 15,
          zIndex: 999
        }}>
          <CloseIcon size={50} onPress={()=>refpanel.current?.hide()} />
        </TouchableOpacity>
      </Animated.View>
      <View style={styles.controls}>
        <View style={styles.rgf}>
          <Picker onchange={setSelectedValue} items={item?.prices} defaultItem={selectedValue} />
          <Text  allowFontScaling={false} style={styles.price}>
            {formatter.format(Number(selectedValue?.price?.replace(/[^0-9]/g, '')) + optiontotal)}
          </Text>
        </View>
        <PlusIcon onPress={() => preOrder(item?.product_id, item?.name)} exist={!ordersStore.exist(item?.product_id)} style={styles.plus} />
      </View>
      <View style={styles.Options}>
        {
          ListOptions.map((e, i) => (
            <ListOptionsAdaptive ct_id={String(e.id)} pr_id={item?.product_id} max={e.maxselect}
              id={String(e.id)} _values={ListOptions.map(e => e.list[0].option)} list={e.list} key={i} title={e.title} />
          ))
        }
      </View>
      <View style={styles.boxMore}>
        <Text allowFontScaling={false} style={styles.textmore}>
          Что-то еще?
        </Text>
        <ScrollView
          automaticallyAdjustContentInsets={true}
          contentInsetAdjustmentBehavior={"automatic"}
          style={styles.scrollmore}
          contentContainerStyle={styles.scrollcontent}
          alwaysBounceHorizontal
          pagingEnabled

          horizontal={true}
          showsHorizontalScrollIndicator={false}
        >
          {
            AddonsStore.listAddons().map((p, i) => <Addons scroll={scroller} _item={p} key={i} />)
          }
        </ScrollView>
      </View>
      {/* </ScrollView> */}
      {/* <Basket style={{
                    position:"absolute",
                    bottom:70
                }} nav={navigation} /> */}
    </Animated.View>
  )
}
// Detail.sharedElements = (route: { params: { item: any; }; }, otherRoute: any, showing: any) => {
//   const item = route.params.item;
//   return [{
//     id: `item.${item?.id}.uri`,
//     animation: 'fade'
//     // resize: 'clip'
//     // align: 'left-top'
//   }];
// };
const styles = StyleSheet.create({
  header_btns: {
    // backgroundColor:"#ccc",
    height: 50,
    width: "100%",
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "flex-end",
    position: "absolute",
    top: 0,
    zIndex: 99
  },
  ctlitems: {
    fontFamily: 'SF Pro Text',
    fontSize: 15,
    color: Colors.gray
  },
  scrollmore: {
    maxWidth: width,
    height: 188,

  },
  scroll: {
    // marginTop: 70,
    height: height,
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  contentContainerStyle: {
    // flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    // marginBottom:height*.5,
    paddingBottom: 100
  },
  scrollcontent: {
    // width: width,
    height: 188
  },
  picker: {
    height: 24,
    width: 70,
    backgroundColor: "#ccc"
  },
  boxMore: {
    width: width,
    height: 270,
    marginBottom: 60,
  },
  textmore: {
    fontFamily: "SF Pro Display",
    fontSize: 15,
    fontWeight: "bold",
    color: Colors.darkBlue,
    textAlign: "left",
    width: width,
    paddingHorizontal: 20,
    marginVertical: 10,

  },
  controls: {
    width: width,
    height: 50,
    marginTop: 15,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "center"
  },
  rgf: {
    width: width * .75,
    height: 50,
    borderRadius: 100,
    borderColor: "#98A0A9",
    borderWidth: 1,
    overflow: "hidden",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10
  },
  plus: {
    marginHorizontal: 5
  },
  price: {
    fontFamily: "SF Pro Text",
    fontSize: 15,
    fontWeight: "bold",
    color: Colors.darkBlue,
  },

  texttag: {
    color: "#98A0A9",
    fontFamily: "SF Pro Text",
    fontSize: 11,
    fontWeight: "300",
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: "#F1F6FA",
    borderRadius: 100,
    marginHorizontal: 5,
    marginVertical: 1
    // overflow:"hidden"
  },
  img: {
    width: width,
    height: height * .35,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    opacity: .9
  },
  checkbox: {
    width: 30,
    height: 30
  },
  details: {
    flex: 1,
    // height:height,
    zIndex: 2,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingBottom: 100,
    borderTopWidth: 10,
    borderColor: "#F1F6FA",
  },
  header: {
    zIndex: 99,
    width: width,
    position: 'absolute',
    top: height * .14,
    borderBottomRightRadius: 50,
    borderBottomLeftRadius: 50
  },
  subheader: {
    height: 24,
    width: width - 30,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    // backgroundColor: "#ffffff99",
    marginHorizontal: 10,
    // paddingVertical:1,
  },
  Options: {
    minHeight: 100,
    width: width,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center"
  },
  listRadios: {
    width: width * .85,
    minHeight: 100,
    marginVertical: 10,
    //  backgroundColor:"#ccc",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "flex-start"
  },
  listRadioTitle: {
    textAlign: "left",
    fontFamily: Fonts.regular,
    fontSize: 14,
    color: Colors.darkBlue,
    marginVertical: 5,
    flexWrap: "wrap"
    // marginHorizontal:3
  },
  name: {
    flex: 3,
    textAlign: "center",
    fontFamily: "SF Pro Display",
    fontSize: 21,
    fontWeight: "bold"
  }
})
export default Detail
