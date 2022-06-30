import { detach, isStateTreeNode, onSnapshot } from 'mobx-state-tree'
import React, { useEffect, useState } from 'react'
import { View, Text, Image, StyleSheet, ImageURISource, Dimensions, Vibration } from 'react-native'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import { useStores } from '../models/rootStore'
import { clickhaptic, Colors, formatter, generateUUID } from '../tools'
import AddedIcon from './buttons/AddedIcon'
import AddIcon from './buttons/AddIcon'
import { TouchableOpacity } from 'react-native-gesture-handler';
const AnimatedPlaceholder = require('react-native-animated-placeholder').default;
interface Props {
    id?: number,
    productid?: number,
    img?: ImageURISource,
    name?: string,
    tags?: Array<string>,
    price?: {
        size: string,
        price: string
    }[],
    openPanel?: (item: any) => any
}
const { width, height } = Dimensions.get("screen");
const Tag = ({ name }: any) => {
    return (
        <View style={styles.tag}>
            <Text  allowFontScaling={false} style={styles.tagText}>
                {name}
            </Text>
        </View>
    )
}

const Card = ({ id, productid, img, openPanel, name, tags, price }: Props) => {
    const [Loaded, setLoaded] = useState(false)
    const { cardsStore, ordersStore } = useStores()
    const [added, setadded] = useState(false);
    let progress = useSharedValue(0)
    const preOrder = () => {
        try {
            const _card = cardsStore.card(Number(id)) as any;
            if (_card) {
                if (!ordersStore.exist(_card.product_id as number)) {
                    let _preOrder = {
                        id: generateUUID(),
                        product_id: _card.product_id as number,
                        img: _card.img as string,
                        name: _card.name,
                        count: 1,
                        price: _card.prices[0]?.price
                    }
                    ordersStore.setOrder(_preOrder).then(() => {
                    })
                } else {
                    ordersStore.removeOrder({ id: _card.product_id as number })
                        .then(() => {
                               console.log("remove order: ",ordersStore.list, new Date().getSeconds());
                        })
                }
            }
            console.log("_card: ",_card);
        } catch (error) {
            console.log("error Card :", error);
        }
    }
    const preOrder0 = () => {
        try {
            const _card = cardsStore.card(Number(id)) as any;
            if (_card && openPanel) {
                openPanel(_card)
            }
        } catch (error) {
            console.log("error open panel :", error); 
        }
    }
    useEffect(() => {
        setadded(ordersStore.exist(productid as number))
        let dispatch = onSnapshot(ordersStore, (snap) => {
            let exist = snap.list.findIndex(e => e.product_id == productid) != -1;
            clickhaptic()
            setadded(exist)
        });
        return () => {
            dispatch()
            setLoaded(false)
        }
    }, [])
    const _Tags: Array<JSX.Element> = [];
    tags?.forEach((e, i) => { _Tags.push(<Tag key={i} name={e} />) });
    const scale = useAnimatedStyle(() => {
        return {
            transform: [{ scale: interpolate(progress.value, [0, 1], [1, .98], Extrapolate.CLAMP) }]
        }
    })
    const setProgress = (n: number) => {
        progress.value = withSpring(n, {
            stiffness: 300
        })
    }
    //  tags
    return (
        <View style={styles.card0}>
            <Animated.View style={[styles.card1, scale]} >
                <TouchableWithoutFeedback style={styles.card} onPress={() => preOrder0()} onPressIn={() => setProgress(1)} onPressOut={() => setProgress(0)} >
                {/* <TouchableWithoutFeedback style={styles.card} onPress={() => preOrder0()} onPressIn={() => setProgress(1)} onPressOut={() => setProgress(0)} > */}
                    <Image source={img as ImageURISource} onLoadEnd={() => {
                        setLoaded(true)
                    }} style={styles.img} />
                    <View style={styles.innerWrapper}>
                        <Text allowFontScaling={false} style={styles.name}>
                            {name}
                        </Text>
                        <View style={styles.tags}>
                            {_Tags}
                        </View>
                        <View style={styles.footerIn}>
                            <Text allowFontScaling={false} style={styles.price}>
                                {
                                    price ? price[0]?.size + " | " + price[0]?.price : "300ml"
                                }
                            </Text>
                            <TouchableOpacity onPress={() => preOrder0()} onPressIn={() => setProgress(1)} onPressOut={() => setProgress(0)}>
                                {(added || !added) && ordersStore.exist(productid as number) ? <AddedIcon /> : <AddIcon />}
                            </TouchableOpacity>
                        </View>
                    </View>
                </TouchableWithoutFeedback>
            </Animated.View>
            {!Loaded && <AnimatedPlaceholder
                itemStyle={{...styles.card1, position:"absolute",left:0}}
                animationType="overlay"
                primaryColor={"#fafafa"} // Specifies the primary color for the linear gradient. Default is '#E0E0E0'.
                secondaryColor={"#e2e2e2"}
            />}
        </View>
    )
}
const styles = StyleSheet.create({
    tags: {
        minHeight: 29,
        width: "100%",
        display: "flex",
        flexDirection: "row",
        justifyContent: "flex-start",
        flexWrap: "wrap",
        flexGrow: 10,
        alignItems: "center",
        marginVertical: 5
    },
    price: {
        fontFamily: "SF Pro Text",
        fontVariant: ["proportional-nums"],
        fontWeight: "bold",
        fontSize: 21,
        color: Colors.white
    },
    footerIn: {
        height: 35,
        width: "100%",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    name: {
        fontFamily: "SF Pro Text",
        fontVariant: ["proportional-nums"],
        fontWeight: "bold",
        fontSize: 24,
        color: Colors.white
    },
    innerWrapper: {
        position: 'absolute',
        bottom: 0,
        width: "90%",
        marginHorizontal: "5%",
        height: "auto",
        paddingBottom: 10,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start"
    },
    tag: {
        //  overflow: "hidden",
        backgroundColor: Colors.white,
        marginHorizontal: 3,
        marginVertical: 3,
        transform: [
            {
                scale: .9
            }
        ],
        borderRadius: 100,
    },
    tagText: {
        fontFamily: "SF Pro Text",
        fontSize: 12,
        color: Colors.gray,
        fontWeight: '700',
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
    card: {
        //   position: "relative"
        width: width * .8,
        //height: Dimensions.get("screen").height > 750 ? Dimensions.get("screen").height*.45 : Dimensions.get("screen").height*.7,
        height: "100%",
        borderRadius: 16,
        overflow: "hidden"
    },
    card0: {
        //   position: "relative"
        width: width * .8,
        //height: Dimensions.get("screen").height > 750 ? Dimensions.get("screen").height*.45 : Dimensions.get("screen").height*.7,
        height: "100%",
        borderRadius: 16,
        margin: 10,
        overflow: "hidden"
    },
    card1: {
        //   position: "relative"
        width: width * .8,
        //height: Dimensions.get("screen").height > 750 ? Dimensions.get("screen").height*.45 : Dimensions.get("screen").height*.7,
        height: "100%",
        borderRadius: 16,
        // margin: 10,
        overflow: "hidden"
    },
    img: {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%"
    }
})
export default Card
