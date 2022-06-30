import { onSnapshot } from 'mobx-state-tree';
import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions } from 'react-native'
import Animated, { Extrapolate, interpolate, interpolateNode, useAnimatedStyle } from 'react-native-reanimated';
import { TypeFavs } from '../models/Favs/favs';
import { useStores } from '../models/rootStore';
import AddFav from './buttons/AddFav';
import FavBox from './FavBox'
import FavPr from './FavPr'
const Favs = Array(10).fill(null);
interface Props {
  progress?:any,
  navigation:any,
  openPanel:(item:any)=>void
}
const {width, height} =Dimensions.get("screen")
const FavSlide = ({progress,openPanel, navigation}: Props) => {
    const [snapmaring, setsnapmargin] = useState(0);
    const animation = useAnimatedStyle(()=>({
        // transform: [{ scaleY: interpolate(progress.value, [0,1], [0,1], Extrapolate.CLAMP) }],
        maxHeight: interpolate(progress.value, [0,1], [0,120], Extrapolate.CLAMP),
        marginBottom:interpolate(progress.value, [0,1], [0,snapmaring], Extrapolate.CLAMP),
        // opacity: interpolate(progress.value, [0,1], [0,1], Extrapolate.CLAMP)
    }))
    const { favsStore } = useStores();
    const [list, setList] = useState<any>()
     useEffect(()=>{
         setList(favsStore.favsList());
         favsStore.favsList().length > 0  ? setsnapmargin(16) : setsnapmargin(0)
          let dispose =  onSnapshot(favsStore, (snap)=>{
          setList(snap.list)
          snap.list.length > 0 ? setsnapmargin(16) : setsnapmargin(0)
          })
          return ()=>dispose()
     }, [])
    return (
        <Animated.ScrollView
            showsHorizontalScrollIndicator={false}
            horizontal={true} style={[styles.slide,animation]}
            showsVerticalScrollIndicator={false}
            automaticallyAdjustContentInsets={true}
            contentInsetAdjustmentBehavior="automatic"
            contentContainerStyle={styles.contentContainer}>
                {/* <AddFav /> */}
            {list?.map((e:any,i:number)=><FavPr navigation={navigation} img={{uri:e.img}} openPanel={openPanel} id={e.product_id} key={i}/>)}
        </Animated.ScrollView>
    )
}
const styles = StyleSheet.create({
    slide: {
        width: width,

        // overflow: 'hidden',
        // backgroundColor: "#ccc",
        
    },
    contentContainer: {
        // maxHeight: 120,
        height:"100%",
        minWidth:width,
        // marginTop:-4,
        justifyContent: "center",
        alignItems: "center"
    }
})
export default FavSlide
