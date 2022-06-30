import React, { useEffect, useRef, useState } from 'react'
import { View, SafeAreaView, Text, Image, StyleSheet, TouchableOpacity, Dimensions, ScrollView, NativeSyntheticEvent, NativeScrollEvent, TouchableWithoutFeedback } from 'react-native'
import BackIcon from '../components/buttons/BackIcon';

import { clickhaptic, Colors, generateUUID } from '../tools';
import PlusIcon from '../components/buttons/PlusIcon';
import Addons from '../components/details/Addons';
import Basket from '../components/basket';
import Picker from '../components/Picker';
import { useStores } from '../models/rootStore';
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import {SharedElement} from 'react-navigation-shared-element';

import { onSnapshot } from 'mobx-state-tree';
import HeartIcon from '../components/HeartIcon';
interface Props {
  navigation: any,
}
const {width, height} = Dimensions.get("screen")
const Detail = ({ navigation }: Props) => {
  const _item = navigation.state.params;
  const { ordersStore,favsStore, AddonsStore } = useStores();
  const [item, setItem] = useState<any>(_item);
   
  const preOrder = (id: number, name: string) => {
    try {
      if (item) {
        // console.log(item);
        clickhaptic()
        if (!ordersStore.exist(id)) {
          let _preOrder = {
            id: generateUUID(),
            product_id: Number(id),
            img: item.uri as string,
            name: item.name,
            count: 1,
            price: selectedValue?.price
          }
          // console.log(item, _preOrder);
          ordersStore.setOrder(_preOrder).then(() => {
          }).catch((err) => {
            // console.log(err);
          })
        } else {
          let _preOrder = {
            ...ordersStore.findPreOrder(item?.product_id) as any,
            count: (ordersStore.findPreOrder(item?.product_id)?.count as number + 1)
          }
          ordersStore.setOrder(_preOrder).then(() => {
            // console.log(ordersStore.findPreOrder(item?.product_id));
          })
        }
      }
      // console.log(_card);
    } catch (error) {
      // console.log(error);
    }
  }
   
  const [selectedValue, setSelectedValue] = useState(item?.prices[0]);
  const [faved, setfaved] = useState(false);
  const scroller = useRef<ScrollView>(null)
  const addfav = ()=>{
       try {
        let id = String(_item?.product_id).match(/[0-9]{6}/g) ?
        String(_item?.product_id).match(/[0-9]{6}/g)  :
        String(_item?.id).match(/[0-9]{6}/g);
         favsStore.addFav({
          //  id:_item?.product_id,
           product_id:String(id),
           img:_item?.uri || _item?.img
         })
        //  console.log(favsStore.list);
       } catch (error) {
        //  console.log(error);
       }
  }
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
    useEffect(()=>{
      let id = String(_item?.product_id).match(/[0-9]{6}/g) ?
      String(_item?.product_id).match(/[0-9]{6}/g)  :
      String(_item?.id).match(/[0-9]{6}/g);
      
      let exist = favsStore.check({product_id:String(id)});
      setfaved(!!exist)
       let dispose = onSnapshot(favsStore, (snap)=>{
            let exist = snap.list?.findIndex(e=>e.product_id == _item?.id) !== -1;
            setfaved(exist)
       })
       return ()=>dispose()
    }, [])
  return (
    <Animated.View  style={styles.details}>
      <Animated.View style={[styles.header, animation1]}>
        <Animated.View style={styles.subheader}>
          <TouchableOpacity onPress={() => navigation.goBack()} >
            <BackIcon style={{
              flex: 1
            }} />
          </TouchableOpacity>
          <Animated.Text style={styles.name}>
            {item?.name}
          </Animated.Text>
          <HeartIcon setFav={addfav} active={faved} size={50} style={{
            flex:1
          }} />
        </Animated.View>
        <Animated.View style={[{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "row"
        }, animation]}>
          {item?.tags.map((e: any, i: number) => <View style={styles.tag} key={i}>
            <Text allowFontScaling={false} style={styles.texttag} >{e}</Text>
          </View>)}
        </Animated.View>
      </Animated.View>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.contentContainerStyle}
        automaticallyAdjustContentInsets={true}
        contentInsetAdjustmentBehavior={"automatic"}
        showsVerticalScrollIndicator={false}
        bounces={false}
        horizontal={false}
        overScrollMode="never"
        onScroll={handlescroll}
        scrollEventThrottle={16}
        ref={scroller}
      >

        <SharedElement id={`${item?.id}-image`}>
        <Image source={{ uri: item?.uri || item?.img }} style={styles.img} />
        </SharedElement>
        {/* </Transition> */}
        <View style={styles.controls}>
          <View style={styles.rgf}>
            {/* <Picker
                itemStyle={styles.ctlitems}
                selectedValue={selectedValue}
                style={styles.picker}
                onValueChange={(itemValue, itemIndex) => setSelectedValue(itemValue)}
                >
                  <Picker.Item label={item?.price} value={item?.price || "none"} />
                  <Picker.Item label={item?.oldprice} value={item?.oldprice || "none"} />
                </Picker> 
                <View style={styles.picker}>
                  </View>*/}
            <Picker onchange={setSelectedValue} items={item?.prices} defaultItem={selectedValue} />
            <Text allowFontScaling={false} style={styles.price}>
              {selectedValue?.price}
            </Text>
          </View>
          <PlusIcon onPress={() => preOrder(item?.product_id, item?.name)} exist={!ordersStore.exist(item?.product_id)} style={styles.plus} />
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
            horizontal={true}
            showsHorizontalScrollIndicator={false}
          >
            {
              AddonsStore.listAddons().map((p, i) => <Addons scroll={scroller} _item={p} key={i} />)
            }
          </ScrollView>
        </View>
      </ScrollView>
      <Basket nav={navigation} />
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
    flex:1,
    backgroundColor:"#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  contentContainerStyle: {
    // flex: 1,
    alignItems: "center",
    justifyContent:"flex-start",
    // marginBottom:height*.5,
    paddingBottom:100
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
    height: height * .6,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    opacity: .9
  },

  details: {
    flex: 1,
    // height:height,
    alignItems: "center",
    backgroundColor:"#ffffff00",
    paddingTop:100
  },
  header: {
    zIndex: 99,
    width: width,
    position: 'absolute',
    top: height*.14,
    borderBottomRightRadius: 50,
    borderBottomLeftRadius: 50
  },
  subheader: {
    height: 24,
    width: width - 30,
    flexDirection: "row",
    justifyContent: "center",
    alignItems:"center",
    // backgroundColor: "#ffffff99",
    marginHorizontal: 10,
    // paddingVertical:1,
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
