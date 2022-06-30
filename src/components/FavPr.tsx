import { onSnapshot } from 'mobx-state-tree'
import React, { useEffect, useState } from 'react'
import { StyleSheet, View, Text, ImageURISource, Image, TouchableWithoutFeedback } from 'react-native'
import { TouchableOpacity } from 'react-native'
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import LinearGradient from 'react-native-svg'
import { useStores } from '../models/rootStore'
import { clickhaptic } from '../tools'
import FavBox from './FavBox'

interface Props {
    img: ImageURISource,
    id: number,
    navigation: any,
    openPanel:(item:any)=>void
}

const FavPr = ({ navigation,openPanel, img, id }: Props) => {
    const { catalogsStore, cardsStore } = useStores();
    const [status, setStatus] = useState();
    const [product, setProduct] = useState<any>({});
    useEffect(() => {
        // console.log(id, catalogsStore.findOneFortags({ id: id }) || catalogsStore.findOne({ id: id }));
        let  _product = catalogsStore.findOneFortags({ id: id }) || catalogsStore.findOne({ id: id });
        _product = _product ? _product : cardsStore.cardbyprid(id)
        
        setProduct(_product)
        let dispatch = onSnapshot(catalogsStore, (snap) => {
            let _product = catalogsStore.findOneFortags({ id: id }) || catalogsStore.findOne({ id: id })
            _product = _product ? _product : cardsStore.cardbyprid(id)
            setProduct(_product)
        })
        return () => dispatch()
    }, [])
    const progress = useSharedValue(0);
    const scale = useAnimatedStyle(() => {
        return {
            transform: [{
                scale: interpolate(progress.value, [0, 1], [1, .96], Extrapolate.CLAMP)
            }]
        }
    })
    const setProgress = (n: number) => {
        progress.value = withSpring(n, {
            stiffness: 300
        })
        // clickhaptic()
        // if (n === 1) {
        //     // let _item = {
        //     //     id: product.id, tags: product.tags, uri: product.img,
        //     //     status: product.status, name:product.name, 
        //     //     product_id:product.product_id, 
        //     //     quantity:product.quantity,
        //     //     // prices:, price, oldprice
        //     // }

        // }
    }
    return (
        <TouchableWithoutFeedback
            onPressIn={() => setProgress(1)}
            onPressOut={() => setProgress(0)}
            onPress={() => openPanel(product)}
        >
            <Animated.View
                style={[styles.wrapper, scale]}>
                <FavBox style={styles.box} />
                <Image style={styles.img} source={img} />
            </Animated.View>
        </TouchableWithoutFeedback>
    )
}
const styles = StyleSheet.create({
    wrapper: {
        // position: "relative",
        width: 66,
        height: 66,
        marginHorizontal: 10,
        marginVertical: 10,
        alignSelf: "center"
    },
    box: {
        position: "absolute",
        top: 0,
        left: 0
    },
    img: {
        position: "absolute",
        top: 3,
        left: 3,
        width: 66,
        height: 66,
        borderRadius: 10
    }
})
export default FavPr
