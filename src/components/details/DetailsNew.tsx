import { View, Text, Dimensions, NativeSyntheticEvent, NativeScrollEvent, Animated as AnimatedRN, TouchableOpacity, StyleSheet, Pressable, GestureResponderEvent, Alert, Vibration } from 'react-native'
import React, { useEffect, useState } from 'react'
import Animated, { Extrapolate, interpolate, useAnimatedRef, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import { ReactNativeDraggablePanelRef } from 'react-native-draggable-panel/dist/DraggablePanel'
import { clickhaptic, Colors, Fonts, formatter1, freeMe, generateUUID, placeholder, Shadows, togglehaptic } from '../../tools'
import LikeButtonPanel from '../buttons/LikeButtonPanel'
import LikeButton from '../buttons/LikeButton'
import CloseIcon from '../mapComponents/closeIcon'
import SwitcherLiquid from '../orders/SwitcherLiquid'
import SelectButton from '../Address/SelectButton'
import SelectButtonPanel from '../Address/SelectButtonPanel'
import SwicherBtnsPrices from '../Address/SwicherBtnsPrices'
import { ListOptions } from './Details'
import { ListOptionsAdaptive } from './listOptions'
import { ListOptionsAdaptivePanel } from './listOptionsPanel'
import { useStores } from '../../models/rootStore'
import { isStateTreeNode, onSnapshot } from 'mobx-state-tree'
import { Slogans } from '../../models/Address/Address'
import Editicon from '../Address/EditIcon'
import BasketPanel from '../basket/basketPanel'
import PlusIcon from '../Address/PlusIcon'
const AnimatedPlaceholder = require('react-native-animated-placeholder').default;

interface Props {
  params: any,
  navigation: any,
  scrollY: Animated.SharedValue<number>,
  refpanel: React.RefObject<ReactNativeDraggablePanelRef>,
  closePanel: () => void
}
const { width, height } = Dimensions.get("screen")
const ImageLoading =  ({uri}:{uri:string})=>{
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    return () => {
      setLoaded(false)
    }
  }, [])
  
  return (
    <View style={{
      width: width,
      height: 500
    }}>
    <Animated.Image 
    onLoadEnd={()=>{
      setLoaded(true)
    }}
    style={{
      width: width,
      height: 500
    }}
    source={{uri}}
        resizeMode="cover"
        loadingIndicatorSource={{
          uri:"https://res.cloudinary.com/dxjubrqnd/image/upload/v1645811773/pimstea/placeholder.3da2d465_s6wdzi.gif"
        }}
     />
     {!loaded && <AnimatedPlaceholder
                itemStyle={{width:width, height:380, position:"absolute",left:0}}
                animationType="overlay"
                primaryColor={"#F1F6FA00"} // Specifies the primary color for the linear gradient. Default is '#E0E0E0'.
                secondaryColor={"#F1F6FA"}
            />}
     </View>
  )
}
const DetailsNew = ({ closePanel, refpanel, params, navigation, scrollY }: Props) => {
  let _item = freeMe(params);


  var new_list_of_options =[]

  if(params.additionalTopping.length == 0 &&  params.cream.length == 0 && params.milk.length == 0 && params.temperature.length == 0  )
  {
      const {catalogsStore} = useStores()
      catalogsStore?.Catalogs.map( e => {
        e.products.map(i =>{
          if(i.name == params.name){
            params = i;
          }
        })
      })
  }
  
  if(params?.temperature.length > 0 ){
    let num = 0;
    let temperature = {
      maxselect: 1,
        id: 9813,
        title: "Температура",
        subtitle:"Выберите обязательно 1 пункт",
        list:[],
    }
    temperature.list = params.temperature.map(e =>({
      id:"9813"+num++,
      option:e.name,
      price: 0
    })) 
    new_list_of_options.push(temperature)
  }
  //cream
  if(params?.cream.length > 0){
    let num = 0;
    let cream = {
      maxselect: 1,
        id: 9814,
        title: "Крем",
        subtitle:"Выберите обязательно 1 пункт",
        list:[],
    }
    cream.list = params.cream.map(e =>({
      id:"9814"+num++,
      option:e.name,
      price: 0
    })) 
    new_list_of_options.push(cream)

  }
  if(params?.milk.length){
    let num = 0;
    let milk = {
      maxselect: 1,
        id: 9815,
        title: "Молоко",
        subtitle:"Выберите обязательно 1 пункт",
        list:[],
    }
    milk.list = params.milk.map(e =>({
      id:"9815"+num++,
      option:e.toppingName,
      price: Number(e.price.split('₽').join(''))
    })) 
    new_list_of_options.push(milk)
  }
  if(params?.additionalTopping.length > 0){
    let num = 0;
    let additionalTopping ={
      maxselect: 4,
      id: 9816,
      title: "Дополнительные ингридиенты",
      subtitle:params?.additionalTopping.length >= 4 ?"Выберите до 4" : "",
      list: [],
    }
    additionalTopping.list = params.additionalTopping.map(e =>({
      id:"9816"+num++,
      option:e.toppingName,
      price: Number(e.price.split('₽').join(''))
    }))  
    new_list_of_options.push(additionalTopping)
  }

  // let _item = params;
  // let s = "sssss"
  //  s = JSON.parse(JSON.stringify(s));
  // console.log("_item:",s, isStateTreeNode(s));
  // {
  //   maxselect: 1,
  //   id: 9813,
  //   title: "Исполнение",
  //   subtitle:"Выберите обязательно 1 пункт",
  //   list: [
  //     {
  //       id: 98130,
  //       option: "Холодный",
  //       price: 0
  //     },
  //     {
  //       id: 98131,
  //       option: "Горячий",
  //       price: 0
  //     }
  //   ]
  // },
  

  const [ActivePrice, setActivePrice] = useState<any>(_item ? Object.keys(_item).length > 0 ?  _item.prices[0] : 0 : 0);
  const scroller = useAnimatedRef<Animated.ScrollView>()
  const { ordersStore, favsStore, AddonsStore, OptionsStore } = useStores();
  const [OPTIONS, setOPTIONS] = useState<any>([]);
  // const [OPTIONS2, setOPTIONS2] = useState<any>([]);
  const [optiontotal, setoptiontotal] = useState<number>(0);
  const [exist , setExist] =  useState(false);
  // const onScrolllChange = (ev: NativeSyntheticEvent<NativeScrollEvent>) => {
  // }
  useEffect(() => {
    let __total = OptionsStore.totalByid(_item?.product_id || "null");
    let _exist = ordersStore.exist(_item?.product_id || "null");
    
    setExist(_exist);
    let __setedOPTIONS = OptionsStore.list?.filter(s => s.product_id == _item?.product_id)
    setoptiontotal(__total)
    setOPTIONS(__setedOPTIONS.map(e => ({
      name: e.name,
      price: e.price
    })))
    // setOPTIONS2(_item.additionalTopping.map(e =>{
    //   console.log('e', e)
    // }))
    let dispose0 = onSnapshot(ordersStore,()=>{
        setExist(ordersStore.exist(_item?.product_id || "null"))
    })
    let dispose = onSnapshot(OptionsStore, (snap) => {
      // setExist(OptionsStore.exist(_item?.product_id || "null"))
      let __total = OptionsStore.totalByid(_item?.product_id || "null");
      let __setedOPTIONS = snap.list.filter(s => s.product_id == _item.product_id)
      setOPTIONS(__setedOPTIONS.map(e => ({
        name: e.name,
        price: e.price
      })))
      setoptiontotal(__total)
    })
    return () => {dispose();dispose0();}
  }, [])
  const _pageY = useSharedValue(0);
  const _locationY = useSharedValue(0);
  const _scrollY = useSharedValue(0);
  const _scrollStartY = useSharedValue(0);
  const scrollStart = (ev: GestureResponderEvent) => {
    ev.preventDefault()
    const { locationY, pageY } = ev.nativeEvent;
    _pageY.value = pageY
    _locationY.value = locationY
  }
  // const scroll = useSharedValue(0);
  //         useDerivedValue(() => { scrollTo(scroller, 0,scroll.value, true); });
  const onscroll = (ev: NativeSyntheticEvent<NativeScrollEvent>) => {
    ev.preventDefault();
    let { y } = ev.nativeEvent.contentOffset;
    let k = (height - ev.nativeEvent.layoutMeasurement.height) / 1.04;
    _scrollY.value = y;
    // if (y >= k) {
    //     // console.log(k, y);
    //     scroller.current.scrollTo({y:80})
    // }
  }
  const progress = useSharedValue(0)
    const scale = useAnimatedStyle(() => {
        return {
            transform: [{
                scale: interpolate(progress.value, [0, 1], [1, .98])
            }]
        }
    })
    const setProgress = (n: number) => {
        progress.value = withSpring(n, {
            stiffness: 150
        })
    }
  const onscrollStart = (ev: NativeSyntheticEvent<NativeScrollEvent>) => {
    ev.preventDefault();
    let { y } = ev.nativeEvent.contentOffset;
    _scrollStartY.value = y;
  }
  // const onTouch = (ev:any)=>{
  //     console.log("panResponder:", ev);
  // }
  const scrollhandler = (ev: GestureResponderEvent) => {
    ev.preventDefault()
    const { locationY, pageY } = ev.nativeEvent;
    // scrollY.value = y
    let y = (1 - (((pageY * 1.08) - (height / 3) - (_pageY.value) / 2) / height))
    // let y = -locationY/height;
    if (y < 1) {
      if (pageY > _pageY.value && _scrollY.value == 0) {
        // console.log(pageY - _pageY.value, locationY);
        // AnimatedRN.spring(refpanel.current?.animatedValue as AnimatedRN.Value, {
        //     toValue:y,
        //     bounciness:200,
        //     useNativeDriver:true,
        //     speed:5
        // }).start()
        refpanel.current?.animatedValue.setValue(y)
      }
    }
  }
  const preOrder = (id: number, name: string) => {
    try {
      if (_item) {

        clickhaptic()
        let _preOrder = {
          id: generateUUID(),
          product_id: Number(id),
          img: _item.uri as string || _item.img as string,
          name: _item.name,
          count: 1,
          price: String(Number(ActivePrice?.price?.replace(/[^0-9]/g, '')) + optiontotal),
          options: OPTIONS
        }
        // console.log(OPTIONS);
        ordersStore.customOrder(_preOrder).then(() => {
        }).catch((err) => {
          console.log(err);
        })
      }
      // console.log(_card);
    } catch (error) {
      // console.log(error);
    }
  }
  const scrollhandlerEnd = (ev: GestureResponderEvent) => {
    ev.preventDefault()
    const { locationY, pageY } = ev.nativeEvent;
    let y = (1 - (((pageY * 1.3) - (height / 3) - (_pageY.value) / 2) / height))
    if (y < 0.60) {
      if (_scrollY.value == 0) refpanel.current?.hide() 
      // AnimatedRN.timing(refpanel.current?.animatedValue as AnimatedRN.Value, {
      //   toValue: 0,
      //   duration: 300,
      //   useNativeDriver: true
      // }).start()
      
      // console.log(y);
    } else {
      AnimatedRN.spring(refpanel.current?.animatedValue as AnimatedRN.Value, {
        toValue: 1,
        bounciness: 200,
        useNativeDriver: true,
        speed: 5
      }).start()
    }
  }
  // const ChangeStatus = () => {
  //   setActivePrice((s: any) => {
  //     // if (l?.id) AddressStore.changeStatus(l?.id, !s);
  //     return   !s;
  //   })
  //   togglehaptic()
  // }
  var active: boolean = false;
  var active_milk: boolean = false;
  var active_cream: boolean = false;
  
  if(OPTIONS.length == 0){
    if(params.cream.length ==0)
      active_cream = true

    if(params.milk.length ==0)
      active_milk = true
      
    if(params.temperature.length == 0)
     active = true
  }

  OPTIONS.map((e : any) =>{ 
    // console.log(e.name)
    if(e.name == "CREAM SALTY" && e.price == 0  || e.name=="CREAM COCONUT" && e.price == 0 || e.name=="БЕЗ КРЕМА" && e.price == 0 || params.cream.length ==0 ||
    e.name == "Cream Salty" && e.price == 0 || e.name=="Cream Coconut" && e.price == 0 || e.name=="Без Крема" && e.price == 0 )
      active_cream = true

    if(e.name == "ТОПЛËНОЕ МОЛОКО" || e.name=="Топлёное молоко" || e.name=="КОКОСОВОЕ МОЛОКО" || e.name=="БАНАНОВОЕ МОЛОКО" || e.name=="Кокосовое молоко" || e.name=="Банановое молоко" || params.milk.length ==0)
      active_milk = true
      
    if(e.name == "Холодный" || e.name == "Тёплый" || params.temperature.length == 0 || 
      e.name == "ХОЛОДНЫЙ" || e.name == "ТËПЛЫЙ" )
     active = true
  })
  return (
    <>
      <Animated.ScrollView
        stickyHeaderIndices={[0]}
        showsHorizontalScrollIndicator
        horizontal={false}
        bounces={false}
        onTouchMove={scrollhandler}
        onTouchEnd={scrollhandlerEnd}
        onScroll={onscroll}
        onScrollBeginDrag={onscrollStart}
        onTouchStart={scrollStart}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        ref={scroller}
        // onScroll={onScrolllChange}
        contentContainerStyle={{
          paddingBottom: 100
        }}
        style={{
          flex: 1,
          // backgroundColor: "#ccc",
          borderRadius: 24
        }}>
        {/* 
      header 
      */}
        <Animated.View style={{
          height: 106,
          width: width,
          flexDirection: "column",
          justifyContent: "space-evenly",
          alignItems: "center",
          paddingTop: 16,
          // paddingBottom: 32,
          // marginBottom: 16,
          ...Shadows.header,
          backgroundColor: "#fff"
        }}>
          <Animated.View style={{
            width: width,
            height: 30,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
            <TouchableOpacity onPress={(ev:GestureResponderEvent)=>{
                ev.preventDefault()
                refpanel.current?.scrollViewRef.current?.scrollTo({
                  x: 0,
                  y: height,
                  animated: true,
              });
            }} style={{
              height: "100%",
              justifyContent: "center",
              alignItems: "center",
              flex: 2
            }}>
              <CloseIcon size={30} />
            </TouchableOpacity>
            <View style={{
              height: "100%",
              flex: 8
            }}>
              <Text allowFontScaling={false} style={{
                fontFamily: Fonts.regular,
                fontSize: 23,
                fontWeight: "700",
                textAlign: "center"
              }}>
                {_item.name}
              </Text>
            </View>
            <LikeButtonPanel _item={_item} />
          </Animated.View>
          <Animated.ScrollView
          horizontal
          automaticallyAdjustContentInsets
            style={{
              width:width,
            }}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              flexDirection: "row",
              width:"auto",
              minWidth:"100%",
              justifyContent: "center",
              alignItems: "center",
              height: "100%",
              // backgroundColor:"#ccc"
            }}
          >
            {
              (_item.tags ? _item.tags : []).map((s: string, i: number) => (
                <View key={i} style={{
                  backgroundColor: "#F1F6FA",
                  borderRadius: 15,
                  paddingHorizontal: 10,
                  paddingVertical: 5,
                  marginLeft: i==0 ? 3+16 : 3,
                  marginRight:i==_item.tags.length-1 ? 3+16 : 3
                }}>
                  <Text  allowFontScaling={false} style={{
                    fontFamily: Fonts.bold,
                    fontSize: 11,
                    fontWeight: "600",
                    color:"#98a0a9"
                  }}>
                    {s}
                  </Text>
                </View>)
              )
            }
          </Animated.ScrollView>
        </Animated.View>
        {/* 
      // IMAGE 
      */}
        <ImageLoading uri={_item?.uri || _item?.img} />
        {/* 
          prices swicher
        */}
        <SwicherBtnsPrices setActivePrice={setActivePrice} ActivePrice={ActivePrice} prices={_item?.prices} />
        {/* 
        list options
      */}
        <View style={styles.Options}>{/*pivo */}
          {
            new_list_of_options.map((e, i) => (
              <ListOptionsAdaptivePanel subtitle={String(e.subtitle)} ct_id={String(e.id)} pr_id={_item?.product_id} max={e.maxselect}
                id={String(e.id)} _values={new_list_of_options.map(e => e.list[0].option)} list={e.list} key={i} title={e.title} />
            ))
          }
        </View>
      </Animated.ScrollView>
      <Animated.View style={{
        width: width,
        height: 50,
        position: "absolute",
        bottom: 50,
        paddingHorizontal: 16,
        // backgroundColor:"#ccc",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <BasketPanel panel={refpanel} nav={navigation} />
       {
         active && active_cream && active_milk ? 
         <Animated.View 
         onTouchStart={()=>setProgress(0)}
         onTouchEnd={()=>{
           preOrder(_item?.product_id, _item?.name)
           setProgress(1)
         }}
       style={[{
         flex: 4,
         // marginHorizontal: 10,
         height: 50,
         backgroundColor: Colors.biskyBlue,
         borderRadius: 100,
         shadowColor: "#000",
         shadowOpacity: .16,
         shadowRadius: 12,
         shadowOffset: {
           width: 0,
           height: 2
         },
         marginLeft:3,
         elevation: 1,
         flexDirection: "row",
         justifyContent: "space-evenly",
         alignItems:"center"
       }, scale]}>
         <PlusIcon style={{
           // alignSelf: "flex-start"
           marginHorizontal:10
         }} fill="#fff" />
         <Text allowFontScaling={false} style={{
           fontFamily: Fonts.regular,
           fontSize: 15,
           fontWeight: "700",
           color: "#fff",
           flex:3
           // alignSelf: "flex-start"
         }}>
           {exist ? "Ещё": "Добавить"}
         </Text>
         <Text allowFontScaling={false} style={{
           flex:3,
             fontFamily:Fonts.bold,
             fontSize:15,
             fontWeight:"700",
             textAlign:"center",
             color:"#fff"
         }}>
            {formatter1.format(Number(ActivePrice?.price?.replace(/[^0-9]/g, '')) + optiontotal)}
         </Text>
       </Animated.View> 
       : 
        <Animated.View 
        onTouchStart={()=>{
          Vibration.vibrate();
          if(!active )
            Alert.alert("Выберите температуру напитка")
          if(!active_cream)
            Alert.alert("Выберите крем для напитка")
          if(!active_milk)
            Alert.alert("Выберите вид молока")
        }}
        // onTouchEnd={()=>{
        //   preOrder(_item?.product_id, _item?.name)
        //   setProgress(1)
        // }}
      style={[{
        flex: 4,
        // marginHorizontal: 10,
        height: 50,
        backgroundColor: "#E0E0E0",
        borderRadius: 100,
        shadowColor: "#000",
        shadowOpacity: .16,
        shadowRadius: 12,
        shadowOffset: {
          width: 0,
          height: 2
        },
        marginLeft:3,
        elevation: 1,
        flexDirection: "row",
        justifyContent: "space-evenly",
        alignItems:"center"
      }, scale]}>
        <PlusIcon style={{
          // alignSelf: "flex-start"
          marginHorizontal:10
        }} fill="#98A0A9" />
        <Text allowFontScaling={false} style={{
          fontFamily: Fonts.regular,
          fontSize: 15,
          fontWeight: "700",
          color: "#98A0A9",
          flex:3
          // alignSelf: "flex-start"
        }}>
          {exist ? "Ещё": "Добавить"}
        </Text>
        <Text allowFontScaling={false} style={{
          flex:3,
            fontFamily:Fonts.bold,
            fontSize:15,
            fontWeight:"700",
            textAlign:"center",
            color:"#98A0A9"
        }}>
           {formatter1.format(Number(ActivePrice?.price?.replace(/[^0-9]/g, '')) + optiontotal)}
        </Text>
      </Animated.View>
       }
      </Animated.View>
    </>
  )
}
const styles = StyleSheet.create({
  texttag: {
    color: "#98A0A9",
    fontFamily: "SF Pro Text",
    fontSize: 11,
    fontWeight: "300",
  },
  tag: {
    // paddingHorizontal: 10,
    // paddingVertical: 5,
    backgroundColor: "#F1F6FA",
    borderRadius: 100,
    // marginHorizontal: 5,
    // marginVertical: 1
    // overflow:"hidden"
  },
  Options: {
    minHeight: 100,
    width: width,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center"
  }

})



export default DetailsNew
