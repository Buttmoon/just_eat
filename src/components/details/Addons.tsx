import { onSnapshot } from 'mobx-state-tree'
import React, { useEffect, useState } from 'react'
import {TouchableWithoutFeedback, } from "react-native-gesture-handler"
import { Image, StyleSheet, TouchableOpacity,TouchableWithoutFeedback as TouchableWithoutFeedback1,  View, Text, ScrollView } from 'react-native'
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import { useStores } from '../../models/rootStore'
import { clickhaptic, Colors, generateUUID } from '../../tools'
import AddBigIcon from '../buttons/AddBigIcon'
import AddedBigIcon from '../buttons/AddedBigIcon'

interface Props {
    _item: any,
    scroll: React.RefObject<ScrollView>
}

const Addons = ({ _item, scroll }: Props) => {
    const { ordersStore, AddonsStore, usersStore } = useStores();
    const [status, setStatus] = useState(ordersStore.exist(_item?.product_id))
    useEffect(() => {
        let dispatch = onSnapshot(ordersStore, (snap) => {
            setStatus(ordersStore.exist(_item?.product_id))
        })
        return () => dispatch()
    }, [])
    const progress = useSharedValue(0);
    const scale = useAnimatedStyle(() => {
        return {
            transform: [{
                scale: interpolate(progress.value, [0, 1], [1, .9], Extrapolate.CLAMP)
            }]
        }
    })
    const preOrder = () => {
        try {
            if (_item) {
                clickhaptic()
                if (!ordersStore.exist(_item?.product_id)) {
                    let _preOrder = {
                        id: generateUUID(),
                        product_id: _item.product_id,
                        img: _item.img,
                        name: _item.name,
                        count: 1,
                        price: _item.price
                    }

                    ordersStore.setOrder(_preOrder).then(() => {
                        scroll.current?.scrollToEnd({
                            animated: true
                        })
                        setStatus(ordersStore.exist(_item?.product_id))
                    })

                } else {
                    ordersStore.removeOrder({ id: _item.product_id as number })
                        .then(() => {
                            setStatus(ordersStore.exist(_item?.product_id))
                        })
                }
                usersStore.refresh()
            }
            // console.log(_card);
        } catch (error) {
            console.log(error);
        }
    }
    const setProgress = (n: number) => {
        progress.value = withSpring(n, {
            stiffness: 300
        })
    }
    return (
        <TouchableWithoutFeedback1>
            <View style={styles.wrapper}>
                <TouchableWithoutFeedback onPressIn={() => setProgress(1)} onPressOut={() => setProgress(0)} onPress={() => preOrder()} >
                    <Animated.Image  progressiveRenderingEnabled source={{ uri: _item.img }} style={[styles.img, scale]} />
                </TouchableWithoutFeedback>
                <Text allowFontScaling={false} style={styles.name}>{_item.name}</Text>
                <Text allowFontScaling={false} style={{
                    ...styles.price,
                    color: status ? Colors.green : Colors.darkBlue
                }}>{_item.price}</Text>
                <TouchableOpacity style={styles.icon} onPress={() => preOrder()}>
                    {
                        status ?
                            <AddBigIcon progress={progress} /> :
                            <AddedBigIcon />
                    }
                </TouchableOpacity>
            </View>
         </TouchableWithoutFeedback1>
    )
}
const styles = StyleSheet.create({
    wrapper: {
        width: 96,
        height: 188,
        flexDirection: "column",
        alignItems: "center",
        marginHorizontal: 6
    },
    icon: {
        shadowOffset: {
            width: .2,
            height: .2
        },
        shadowColor: "#444",
        shadowRadius: 16,
        shadowOpacity: .1
    },
    img: {
        width: 96,
        height: 96,
        borderRadius: 16,
        backgroundColor: "#F1F6FA"
    },
    name: {
        fontFamily: "SF Pro Text",
        fontSize: 15,
        textAlign: "center",
        marginVertical: 4
    },
    price: {
        fontFamily: "SF Pro Text",
        fontSize: 11,
        fontWeight: "700",
        textAlign: "center",
    }
})
export default Addons
