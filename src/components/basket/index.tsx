import { onSnapshot } from 'mobx-state-tree';
import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, ViewStyle, Pressable } from 'react-native'
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import Svg, { SvgProps, Path, G, Rect } from "react-native-svg";
import { useStores } from '../../models/rootStore';
import { Colors, formatter } from '../../tools';
import AvatarIcon from './AvatarIcon';

export const Burger = function (props: SvgProps) {
  return (
    <Svg
      width={24}
      height={24}
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M19.75 12a.75.75 0 00-.75-.75H5a.75.75 0 000 1.5h14a.75.75 0 00.75-.75zM19.75 7a.75.75 0 00-.75-.75H5a.75.75 0 000 1.5h14a.75.75 0 00.75-.75zM19.75 17a.75.75 0 00-.75-.75H5a.75.75 0 000 1.5h14a.75.75 0 00.75-.75z"
        fill="#13202F"
      />
    </Svg>
  );
}
export const SettingIcon = (props: SvgProps) => {
  return (
    <Svg
      width={74}
      height={74}
      fill="none"
      /* xmlns="http://www.w3.org/2000/svg" */
      {...props}
    >
      <G>
        <Rect x={12} y={8} width={50} height={50} rx={25} fill="#fff" />
        <Path
          d="M37 36a3 3 0 100-6 3 3 0 000 6z"
          stroke="#000"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M44.4 36a1.65 1.65 0 00.33 1.82l.06.06a1.998 1.998 0 010 2.83 1.998 1.998 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V42a2 2 0 01-4 0v-.09A1.65 1.65 0 0034 40.4a1.65 1.65 0 00-1.82.33l-.06.06a1.998 1.998 0 01-2.83 0 1.998 1.998 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H28a2 2 0 010-4h.09A1.65 1.65 0 0029.6 30a1.65 1.65 0 00-.33-1.82l-.06-.06a1.998 1.998 0 010-2.83 1.998 1.998 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H34a1.65 1.65 0 001-1.51V24a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a1.998 1.998 0 012.83 0 1.998 1.998 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V30a1.65 1.65 0 001.51 1H46a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1v0z"
          stroke="#000"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
    </Svg>
  );
}
export const MapMarkerIcon = function(props: SvgProps){
  return(
    <Svg

    width={32}
    height={38}
    {...props}
    >
    <Path
        fill="#000"
        d="M.918 14.275C1.548 6.632 7.935.75 15.604.75h.792c7.669 0 14.056 5.882 14.686 13.525a15.937 15.937 0 0 1-3.546 11.398L18.75 36.42a3.55 3.55 0 0 1-5.498 0L4.464 25.672A15.937 15.937 0 0 1 .918 14.275zm21.554-.636a1.375 1.375 0 0 0-1.944-1.945l-5.445 5.445-2.694-2.695a1.375 1.375 0 1 0-1.945 1.945l3.667 3.667a1.375 1.375 0 0 0 1.945 0l6.416-6.417z"
    />
</Svg>
  )
}
export const BasketIcon = function(props: SvgProps) {
  return (
    <Svg
      width={24}
      height={24}
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.25 7.25v-.12a4.75 4.75 0 119.5 0v.12h1.501c.571 0 1.056.419 1.14.984l.218 1.493c.43 2.938.43 5.924 0 8.862a3.135 3.135 0 01-2.779 2.664l-.629.065c-2.793.29-5.609.29-8.402 0l-.629-.065a3.135 3.135 0 01-2.779-2.664 30.565 30.565 0 010-8.862l.219-1.493a1.151 1.151 0 011.139-.984H7.25zm3.94-3.267a3.25 3.25 0 014.06 3.147v.12h-6.5v-.12a3.25 3.25 0 012.44-3.147zM7.25 8.75V11a.75.75 0 001.5 0V8.75h6.5V11a.75.75 0 001.5 0V8.75h1.2l.175 1.194c.409 2.794.409 5.633 0 8.428a1.635 1.635 0 01-1.45 1.39l-.629.064c-2.69.28-5.402.28-8.092 0l-.63-.065a1.635 1.635 0 01-1.449-1.39 29.067 29.067 0 010-8.427L6.05 8.75h1.2z"
        fill="#13202F"
      />
    </Svg>
  );
}

interface Props {
    sum?:number,
    nav?:any,
    style?:ViewStyle
}
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const Basket = ({sum, nav, style}: Props) => {
    const [showSetting, setShowSetting] = useState(false);
    const { ordersStore, OptionsStore } = useStores()
     const [total, settotal] = useState(ordersStore.total());
    const progress =  useSharedValue(0);
    const scale = useAnimatedStyle(()=>{
      return {
        transform:[{
          scale:interpolate(progress.value, [0,1], [1,.98], Extrapolate.CLAMP)
        }]
      }
    })
    const setProgress =  (n:number)=>{
      progress.value =  withSpring(n, {
        stiffness:200
      })
    }
     useEffect(()=>{
      settotal(ordersStore.total())
      //console.log(ordersStore.total());
      
     let disposer = onSnapshot(ordersStore, (newSnapshot) => {
        // console.info("Got new snapshot:", newSnapshot)
         
        settotal(ordersStore.total())
        // console.log(ordersStore.list[0]);
    })
  //   let disposer0 = onSnapshot(OptionsStore, (newSnapshot) => {
  //     // console.info("Got new snapshot:", newSnapshot)
  //     settotal(s=>s+OptionsStore.total())
  //     // console.log(ordersStore.total());
  // })
    return ()=>{
      disposer();
      // disposer0();
    }
     }, [])
    return (
      <View style={[styles.basketView, style]}>
         {/* {showSetting&&<TouchableOpacity onPress={()=>{
           setShowSetting(!showSetting)
           nav.navigate("Profile")}} style={{...styles.profileGoButton,  alignSelf:total ? "flex-end" : "flex-start"}}>
            <SettingIcon />
            </TouchableOpacity>} */}
        <View style={styles.Basket}>
            {total ? 
            <AnimatedPressable
            onPressIn={()=>setProgress(1)}
            onPressOut={()=>setProgress(0)}
             onPress={()=>nav.navigate("Orders")} style={[styles.left, scale]}>
                <BasketIcon style={styles.BasketIcon}/>
            <Text
            allowFontScaling={false}
             style={styles.TITLE}
            >Корзина</Text>
            <Text
              allowFontScaling={false}
             style={styles.sum}
            >{total && ordersStore.list.length != 0 ? formatter.format(total) : "Нет заказов"}</Text>
            </AnimatedPressable> : <View />}
            {/* <TouchableOpacity onPress={()=>{
           nav.navigate("Profile")}}  style={styles.right}>
            <AvatarIcon size={55}/>
            </TouchableOpacity> */}
            {/* <TouchableOpacity style={styles.right} onPress={()=> setShowSetting(!showSetting)}>
            <Burger />
            </TouchableOpacity> */}
        </View>
        </View>
    )
}
const styles = StyleSheet.create({
    BasketIcon:{
      marginHorizontal:2,
      marginLeft:10,
    },
    TITLE:{
        flex: 1,
        fontFamily:"SF Pro Display",
        fontSize:15,
        fontWeight:"bold",
        color:"#000000",
        paddingLeft:5
    },
    sum:{
     fontFamily:"SF Pro Text",
     fontSize:15,
    //  marginRight:0,
     fontWeight:"bold",
     color:Colors.biskyBlue,
     flex: .7,
     textAlign: "right",
     marginRight:10
    },
    Basket:{
       // width: Dimensions.get("screen").width*.9,
       flexDirection:"row",
      //position: "absolute",
      //bottom: 40,
      marginHorizontal:"auto",
      shadowColor:"#ccc",
      shadowOpacity:.3,
      shadowRadius:100,
      shadowOffset:{
        width:0,
        height:0
      }
    },
    left:{
        width:"100%",
        height: 50,
        // elevation:2,
        shadowColor:Colors.gray,
        shadowOffset:{width:0, height:4},
        shadowRadius:12,
        flexDirection:"row",
        justifyContent:"flex-start",
        alignItems:"center",
        borderRadius:100,
        overflow: "hidden",
        backgroundColor:Colors.white,
        paddingHorizontal:5
    },
    right:{
        marginHorizontal:10,
     borderRadius:100,
    //  width:50,
    //  height: 50,
     justifyContent:"center",
     alignItems:"center",
     backgroundColor:Colors.white
    },
    profileGoButton:{
      /* marginRight:5, */
      //marginBottom:10,
      borderRadius:100,
      //width:50,
      //height: 50,
      shadowColor:Colors.gray,
      shadowOffset:{width:0, height:4},
      shadowRadius:12,
      justifyContent:"center",
      alignItems:"center",
     
      overflow: "hidden",
      //backgroundColor:Colors.white
    },
    basketView:{
        width: Dimensions.get("screen").width*.9,
        flexDirection:"column",
        position: "absolute",
        bottom: 55,
        elevation:.5,
        shadowColor:"#444",
        shadowOffset:{
          width:0,
          height:.7
        },
        shadowOpacity:.07,
        shadowRadius:3
    }
})
export default Basket