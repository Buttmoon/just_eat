import React, { useEffect, useState } from 'react'
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions, Pressable } from 'react-native'
import { clickhaptic, Colors, Fonts, generateUUID } from '../../tools';
import AddedIcon from '../buttons/AddedIcon';
import AddIcon from '../buttons/AddIcon';
import { SwipeablePanel } from 'rn-swipeable-panel';
import { useStores } from '../../models/rootStore';
import { SharedElement } from 'react-navigation-shared-element';
import { TouchableHighlight, TouchableWithoutFeedback } from 'react-native-gesture-handler';
import { onSnapshot } from 'mobx-state-tree';
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, Value, withSpring } from 'react-native-reanimated';
import Detail from '../details/Details';
const { width, height } = Dimensions.get("screen")
interface Props {
    openPanel: (item: any) => void,
    products: Array<{
        id?: number;
        img: string;
        name: string;
        prices: {
            size: string;
            price: string;
        }[];
        product_id: number;
        tags: string[];
        oldprices: null | {
            size: string;
            price: string;
        }[];
        status: boolean;
        temperature:[];
        milk:[];
        cream:[];
        additionalTopping:[];
    }>,
    navigation: any,
    setDataLayout: React.Dispatch<React.SetStateAction<any[]>>
}
const Product = ({ id, openPanel, uri, status, name, product_id, quantity, setDataLayout, price, prices, tags, oldprice, navigation,temperature,milk,cream ,additionalTopping}: any & {
    setDataLayout: React.Dispatch<React.SetStateAction<any[]>>
}) => {
    const [added, setadded] = useState(status);
    const item = { id, tags, uri, status, name, product_id, quantity, prices, price, oldprice,temperature,milk,cream,additionalTopping };
    const { cardsStore, catalogsStore, ordersStore } = useStores()
    const [seens, setSEENS] = useState({})
    const preOrder = (id: number, name: string) => {
        try {
            setadded(!added)
            clickhaptic()
            if (!ordersStore.exist(id)) {
                let _preOrder = {
                    id: generateUUID(),
                    product_id: product_id,
                    img: uri,
                    name: name,
                    count: 1,
                    price: price
                }
                ordersStore.setOrder(_preOrder).then(() => {
                    catalogsStore.switchStatus(id, true)
                })
            } else {
                ordersStore.removeOrder({ id: id as number })
                    .then(() => {
                        catalogsStore.switchStatus(id, false)
                    })
            }
            // console.log(_card);
        } catch (error) {
            // console.log(error);
        }
    }
    let progress = useSharedValue(0);
    const setProgress = (n: number) => {
        progress.value = withSpring(n, {
            stiffness: 100
        })
        // if (n === 1) {
        //     progress.value = withSpring(0, {
        //         stiffness: 100
        //     })
        // }
    }
    const scale = useAnimatedStyle(() => {
        return {
            transform: [{
                scale: interpolate(progress.value, [0, .5, 1], [1, .92, 1], Extrapolate.CLAMP)
            }]
        }
    })

    useEffect(() => {
        let dispose = onSnapshot(ordersStore, (snap) => {
            setadded(ordersStore.exist(product_id))
        })
        return () => dispose()
    }, [])
    return (
        <Pressable onPress={() => {
            // console.log(openPanel);
            openPanel ? openPanel(item) : null
        }}
            style={styles.btnproduct}
        >
            <Animated.View style={styles.product}>
                {/* <SharedElement id={`${item.id}-image`} > */}
                <TouchableWithoutFeedback onPressIn={() => setProgress(.8)}
                    onPressOut={() => setProgress(1)}
                    >
                    <Animated.Image source={{ uri }} style={[styles.image, scale]} />
                </TouchableWithoutFeedback>
                {/* </SharedElement> */}
                <View style={styles.prfooter}>
                        <View >
                            <Text allowFontScaling={false} style={styles.textTitle1}>
                                {name}
                            </Text>
                        <View style={styles.infos}>
                            {/* <Text allowFontScaling={false} style={styles.textTitle}>
                                {name}
                            </Text> */}
                            <View style={styles.conteinerik}>
                                <Text allowFontScaling={false} style={styles.textquantity}>
                                    {quantity}
                                </Text>
                                <Text allowFontScaling={false} style={{ ...styles.textprice, color: oldprice ? Colors.red : Colors.darkBlue }}>
                                    {price}
                                    {oldprice && <Text allowFontScaling={false} style={{
                                        ...styles.textoldprice, textDecorationStyle: "solid"
                                    }}>
                                        {oldprice}
                                    </Text>}
                                </Text>
                            </View>
                            <TouchableOpacity
                                style={{
                                    // flex: 1,
                                    alignItems:"flex-end",
                                    width: "50%",
                                    marginTop:-8
                                }}
                                onPress={() => {
                                    openPanel(item)}}>
                                {added ? <AddedIcon /> : <AddIcon />}
                            </TouchableOpacity>
                        </View>
                    </View>
                    
                </View>
            </Animated.View>
        </Pressable>
    )
}

const Catalog = ({ openPanel, products, setDataLayout, navigation }: Props) => {
    // products.map((p,i)=>{
    //     console.log(i,"additionalTopping : ",p.additionalTopping )
    //     console.log(i,"cream : ",p.cream )
    //     console.log(i,"milk : ",p.milk )
    //     console.log(i,"temperature : ",p.temperature)
    // })
    //save point
    return (
        <View style={styles.Catalog}>
            {
                products.map((p, i) => (<Product
                    key={i}
                    openPanel={openPanel}
                    setDataLayout={setDataLayout}
                    id={p.product_id}
                    {...{
                        uri: p.img, product_id: p.id, tags: p.tags, status: p.status, name: p.name,temperature: p.temperature,cream: p.cream,milk:p.milk,additionalTopping: p.additionalTopping,
                        quantity: p?.prices[0]?.size, prices: p?.prices, price: p?.prices[0]?.price, oldprice: (p.oldprices && p.oldprices.length >0 ? p.oldprices[0]?.price : null), navigation
                    }}
                />))
            }
        </View>
    )
}
const styles = StyleSheet.create({
    conteinerik: {
        width:"50%"
    },
    btnproduct: {
        width: Dimensions.get("screen").width / 2.2,
        minWidth: Dimensions.get("screen").width / 2.6,
        height: (Dimensions.get("screen").width / 2.8) * 2.2,
        position: "relative",
        marginVertical: 5,
        flexBasis:"auto",
        flexGrow:1
    },
    product: {
        flex: 1,
        display: "flex",
        flexShrink: 2,
        // backgroundColor:"#4cc",
        alignSelf: "stretch",
        flexDirection: "column",
        justifyContent: "space-around",
        alignItems: "center",
    },
    textprice: {
        fontSize: 15,
        fontFamily: "SF Pro Text",
        fontWeight: 'bold',
        textAlignVertical: "top",

        //  backgroundColor:"#ccc"
    },
    textoldprice: {
        fontFamily: Fonts.bold,
        fontSize: 11,
        fontWeight: "500",
        color: Colors.darkBlue,
        textDecorationLine: "line-through",
        position: "absolute",
        top: 10
        // height:30,
        // marginHorizontal:3,
        // textAlignVertical:"top",
        // alignSelf:"flex-start"
    },
    textquantity: {
        fontFamily: "SF Pro Text",
        fontSize: 11,
        fontWeight: "600",
        color: Colors.gray
    },
    textTitle: {
        fontFamily: "SF Pro Text",
        fontSize: 15,
        lineHeight: 15,
        fontWeight: "400",
        color: Colors.darkBlue
    },
    textTitle1: {
        fontFamily: "SF Pro Text",
        fontSize: 15,
        lineHeight: 15,
        fontWeight: "400",
        color: Colors.darkBlue,
        paddingBottom:10
    },
    image: {
        width: Dimensions.get("screen").width / 2.2,
        height: Dimensions.get("screen").width / 2.2 + 40,
        borderRadius: 16,
        overflow: "hidden"
    },
    prfooter: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        height: 54,
        width: Dimensions.get("screen").width / 2.2
    },
    infos: {
        flex: 1,
        width: "100%",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-evenly",
        height: 70
    },
    Catalog: {
        width: Dimensions.get("screen").width,
        alignSelf: "center",
        overflow: "hidden",
        flexDirection: "row",
        flexWrap: "wrap",
        // flex: 1,
        
        height: "auto",
        marginVertical: 5,
        marginBottom: 50
    }
})
export default Catalog
