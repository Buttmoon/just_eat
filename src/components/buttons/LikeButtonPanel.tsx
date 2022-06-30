import { onSnapshot } from "mobx-state-tree";
import React, { useEffect, useState } from "react";
import { Pressable, StyleSheet } from "react-native";
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { useStores } from "../../models/rootStore";
import { clickhaptic } from "../../tools";
import Hearth from "./Hearth";
import HearthPanel from "./HearthPanel";
const LikeButtonPanel = ({_item}:{_item:any}) => {
    const { favsStore } = useStores()
    const [faved, setFaved] = useState(false);
    const liked = useSharedValue(0);
    const addfav = () => {
      try {
        let id = String(_item?.product_id).match(/[0-9]{6}/g) ?
          String(_item?.product_id).match(/[0-9]{6}/g) :
          String(_item?.id).match(/[0-9]{6}/g);
        favsStore.addFav({
          //  id:_item?.product_id,
          product_id: id ? String(id) : String(_item?.product_id) ,
          img: _item?.uri || _item?.img
        })
        //  console.log(String(_item?.product_id));
      } catch (error) {
        console.log(error);
      }
    }
    useEffect(() => {
        let id = String(_item?.product_id).match(/[0-9]{6}/g) ?
          String(_item?.product_id).match(/[0-9]{6}/g) :
          String(_item?.id).match(/[0-9]{6}/g);
    
        let exist = favsStore.check({ product_id: id ? String(id) : String(_item?.product_id) });
        
        setFaved(!!exist);
        let dispose = onSnapshot(favsStore, (snap) => {
          let  _id = id ? String(id) : String(_item?.product_id)
          let exist = snap.list?.findIndex(e => e.product_id == _id) !== -1;
          setFaved(exist);
        })
        return () => dispose()
      }, [])
    useEffect(()=>{
      liked.value = withSpring(faved ? 1 : 0);
      faved ?  clickhaptic() : null;
    },[faved])
    const outlineStyle = useAnimatedStyle(() => {
      return {
        transform: [
          {
            scale: interpolate(liked.value, [0, 1], [1, 0], Extrapolate.CLAMP),
          },
        ],
      };
    });
  
    const fillStyle = useAnimatedStyle(() => {
      return {
        transform: [
          {
            scale: liked.value,
          },
        ],
      };
    });
  
    return (
      <Pressable style={{
            // justifyContent:"flex-end",
            marginHorizontal:15
      }} onPress={() =>addfav()}>
        <Animated.View style={[StyleSheet.absoluteFillObject, outlineStyle]}>
          <HearthPanel
          active={false}
          size={32}
          />
        </Animated.View>
  
        <Animated.View style={fillStyle}>
        <HearthPanel
          active={true}
          size={32}
          />
        </Animated.View>
      </Pressable>
    );
  };
  export default LikeButtonPanel;