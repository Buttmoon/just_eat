import React, { ForwardedRef, forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View, Text, ScrollView, StyleSheet, Dimensions, TouchableOpacity, ViewStyle } from 'react-native'

import { useStores } from '../models/rootStore'
import { TypeTags } from '../models/Tags/Tags'
import { Tag } from '../styledComponents'
import { Colors, freeMe } from '../tools'
//import ScrollingButtonMenu from "react-native-scroll-menu"
const ScrollingButtonMenu = require("react-native-scroll-menu").default;
interface Props {
    scrollto: any,
    index: number,
    scrollToTop: any
}
const { height } = Dimensions.get("screen")

const TypesTags = forwardRef(({ scrollto, scrollToTop, index }: Props, ref:ForwardedRef<{
    // Tagscrollto:(n:number)=>void,
    setActivetag:React.Dispatch<any>,
    setCl:React.Dispatch<any>,
    cl:boolean
}>) => {
    const { tagsStore, catalogsStore } = useStores()
    // let _initial = tagsStore.Tagslist()[1] as any;
    const [cl, setCl] =  useState(false)
    const [layout, setLayout] = useState<any[]>([]);
    const [activetag, setActivetag] = useState<any>(0)
    let list = ["все"].concat(catalogsStore.Catalogs?.map(e => e.name) as string[] || [])
    let _initial = list[0];
    const scroller =  useRef<ScrollView>(null)
    // const Tagscrollto = (n:number)=>{
    //     scroller.current?.scrollTo({
    //         x:layout[n] ?  n<3 ? 0 : n*(layout[n]) :  n<2 ? 0 : n > layout.length-3 ? 99999 : 100,
    //         y:0,
    //         animated:true
    //     })
    // }
    let _listempty = freeMe(catalogsStore.Catalogs);
    // let _listtags = [{ id: 0, name: "все" }].concat(_listempty?.map((e: any, i: number) => e = {
    //     id: i + 1,
    //     name: e.name,
    // }) || [])
    let _listtags = _listempty?.map((e: any, i: number) => e = {
        id: i + 1,
        name: e.name,
    }) || []
    useImperativeHandle(ref, () => ({
        setActivetag,
        setCl,
        cl
      }));

    const [active, setactive] = useState(_initial);
    useEffect(() => {
        setactive(list[index])
    }, [index])
    return (
        <View
            // ref={scroller}
            // showsHorizontalScrollIndicator={false}
            // horizontal={true} style={styles.slide}
            // showsVerticalScrollIndicator={false}

            // automaticallyAdjustContentInsets={true}
            // contentInsetAdjustmentBehavior="automatic"
            // contentContainerStyle={styles.contentContainer}>
            style={styles.slide}
            >
                <ScrollingButtonMenu  items={_listtags}
                            activeColor={Colors.white}
                            textStyle={{
                                justifyContent: "center",
                                alignItems: "center",
                                fontFamily: 'SF Pro Text',
                                fontSize: 11,
                                // paddingHorizontal: 5,
                                paddingTop: 0,
                                color:"#444",
                                textAlignVertical: "center",
                                textAlign: "center",
                                fontWeight: "700"
                            }}
                            buttonStyle={{
                                paddingTop: 5,
                                height: 30,
                                borderColor:Colors.gray
                            } as ViewStyle}
                            activeBackgroundColor={Colors.darkBlue}
                            onPress={(d: any) => {
                                setCl(true)
                                setActivetag(d.id)
                                scrollto(d.name)
                            }} selected={activetag} />
            {/* {(list ? list : []).map(
                (e, i) =>
                    <TouchableOpacity
                    onLayout={(ev)=>{
                        ev.persist()
                        setLayout((ds: any)=>{
                            return [...ds, ev.nativeEvent?.layout.width]
                        })
                    }}
                        style={styles.btn}
                        onPress={() => {
                            scrollto(e)
                            //  setactive(e)
                        }} key={i}>
                        <Tag active={e == active} >{e}</Tag>
                    </TouchableOpacity>
            )} */}
        {/* </ScrollView> */}
        </View>
    )
})
const styles = StyleSheet.create({
    slide: {
        height: 69,
        // marginTop:16,
        width: Dimensions.get("screen").width,
        // backgroundColor: "#ffffff00",
        borderTopColor: "#E0E3E5",
        borderTopWidth: 1,
        // backgroundColor:"#ccc"

    },
    btn: {
        //borderColor:"transparent",
        borderRadius: 100,
        overflow: "hidden",
        borderWidth: .6,
        marginHorizontal: 5,
        borderColor: Colors.gray,
    },
    contentContainer: {
        height: "100%",
        justifyContent: "flex-start",
        alignContent:"center",
        alignSelf:"center",
        // backgroundColor:"#ccc",
        paddingHorizontal: 11,
        alignItems: "center",
        minWidth: "100%",
    }
})
export default TypesTags
