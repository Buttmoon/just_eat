import { onSnapshot } from 'mobx-state-tree';
import React, { useEffect, useState } from 'react'
import { ScrollView, StyleSheet, Dimensions, TouchableOpacity, Animated,View, Text, ImageURISource } from 'react-native'

import { TypeCards } from '../models/Cards/cards';
import { useStores } from '../models/rootStore';
import Card from './Card'

interface Props {
active?:number,
openPanel?:(item:any)=>any
}
const { width, height} = Dimensions.get("screen")
const CardsSlide = ({openPanel, ...props}: Props) => {
    const [LIST, SETLIST] = useState<any[]|any>([])
    const { cardsStore } = useStores()
    // let y = new Animated.Value(0);
    // let handler = Animated.event(
    //     [
    //         {
    //             nativeEvent: { contentOffset: { y: y } }
    //         }
    //     ],
    //     {
    //         useNativeDriver: true  // <- Native Driver used for animated events
    //     }
    // )
    useEffect(()=>{
         SETLIST(cardsStore.Cardslist()??[])
       let dispose = onSnapshot(cardsStore,(snap)=>{
        SETLIST(snap.list)
       })
       return ()=>dispose();
    },[])
    return (
        <View style={styles.cardsWarapper}>
            <Text allowFontScaling={false} style={styles.title}>
                Начни день с PIMS!
            </Text>
            <ScrollView
                scrollEventThrottle={16}
                showsHorizontalScrollIndicator={false}
                horizontal={true} style={styles.slide}
                automaticallyAdjustContentInsets={true}
                decelerationRate={"fast"}
                snapToInterval={width*.8} //your element width
                snapToAlignment={"start"}
                focusable
                contentInsetAdjustmentBehavior="automatic"
                contentContainerStyle={styles.contentContainer}>
                {LIST
                .map(({ img, id, product_id, name, tags, prices }:any, i:number) => <Card
                    openPanel={openPanel}
                    id={Number(id)}
                    productid={Number(product_id)}
                    img={{ uri: img }}
                    name={name}
                    tags={tags}
                    price={prices}
                    key={i}
                />)}
            </ScrollView>
        </View>
    )
}
const styles = StyleSheet.create({
    title: {
        marginHorizontal: 25,
        marginTop:17,
        marginBottom: 2,
        // width: "80%",
        fontFamily: "SF Pro Display",
        fontSize: 21,
        fontWeight: "bold"
    },
    cardsWarapper: {
        height: 493,
        width: Dimensions.get("screen").width
    },
    slide: {
        marginTop: 10,
        maxHeight: 420,
        width: width,
        // backgroundColor: "#ccc",
    },
    contentContainer: {
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal:width*.03
    }
})
export default CardsSlide
