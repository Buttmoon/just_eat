import { onSnapshot } from 'mobx-state-tree';
import * as React from 'react';
import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, Pressable } from 'react-native';
import AnimatedCheckbox from 'react-native-checkbox-reanimated';
import { RadioButton, Checkbox } from 'react-native-paper';
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useStores } from '../../models/rootStore';
import { clickhaptic, Colors, Fonts, formatter, formatter1, togglehaptic } from '../../tools';
import SelectButton from '../Address/SelectButton';
import SelectButtonPanel from '../Address/SelectButtonPanel';
export interface ListOptionsProps {
    list?: {
        option: string,
        price: number,
        id: number
    }[],
    subtitle?:string,
    _values?: string[],
    title?: string,
    i?: number,
    id?: string,
    pr_id?: string,
    max?: number,
    ct_id?:string
}
const { width, height } = Dimensions.get("screen")
export function ListOptionsAdaptivePanel({ list,ct_id, pr_id, _values, id, max,subtitle, title, i }: ListOptionsProps) {
    const [options, setOptions] = useState<any>();
    const [values, setValues] = useState<any>(_values);
    const { OptionsStore } = useStores();
    useEffect(() => {
        let dispose = onSnapshot(OptionsStore, (snap) => {
            setOptions(snap.list)
        })
        return () => dispose()
    }, [])
    return (
        <View key={i} style={styles.listRadios}>
            <Animated.View style={{
        height: 30,
        width: width,
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        // paddingHorizontal: 16,
        marginVertical: 8
      }}>
        <Text allowFontScaling={false} style={{
          fontFamily: Fonts.regular,
          fontStyle: "normal",
          fontWeight: "500",
          fontSize: 14,
          color: '#98A0A9'
        }}>
          {title}
        </Text>
        <Text allowFontScaling={false} style={{
          fontFamily: Fonts.bold,
          fontStyle: "normal",
          fontWeight: "300",
          fontSize: 12,
          color: '#98A0A9'
        }}>
          {subtitle}
        </Text>
      </Animated.View>
            {
                (list || []).map((s, u) => (
                    <CheckBoxPanel max={max as number} ct_id={ct_id as string} pr_id={pr_id} key={u} id={s.id} price={s.price} setValues={setValues} option={s.option} values={values} i={i as any} />
                ))
            }
        </View>
    );
}
const CheckBox = ({
    option,
    values,
    ct_id,
    i,
    id,
    price,
    pr_id,
    max,
    setValues
}: {
    id: number,
    values: any[]
    option: any,
    ct_id:string,
    price: number,
    i: number,
    setValues: any,
    pr_id?: string,
    max?: number
}) => {
    const { OptionsStore } = useStores()
    const [value, setValue] = useState(false)
    useEffect(() => {
       let ifexist = OptionsStore.list?.findIndex(s => s.id == String(id) && s.product_id == pr_id) != -1;
       setValue(ifexist)
        let dispose = onSnapshot(OptionsStore, (snap) => {
            let list  = snap.list?.filter(w=>w.product_id == pr_id)
            let exist = list?.findIndex(s => s.id == String(id)) != -1;
            setValue(exist)
            // console.log(snap.list);
        })
        return () => dispose();
    }, [])
    return (
        <View
            style={{
                width: "100%",
                flexDirection: "row",
                justifyContent: "flex-start",
                alignItems: "center",
                marginTop: 10
            }}>
            <Pressable onPress={() => {
                OptionsStore.addOption({
                    id:String(id),
                    category_id:String(ct_id),
                    product_id:String(pr_id),
                    name:option,
                    price:price
                }, max as number)
                .then(e=>clickhaptic())
                .catch(s=>{
                   // console.log(s)
                })
            }} style={styles.checkbox}>
                <AnimatedCheckbox
                    checked={value}
                    highlightColor={Colors.darkBlue}
                    checkmarkColor="#ffffff"
                    boxOutlineColor={Colors.darkBlue}
                />
            </Pressable>
            <Pressable onPress={() => {
                OptionsStore.addOption({
                    id:String(id),
                    category_id:String(ct_id),
                    product_id:String(pr_id),
                    name:option,
                    price:price
                }, max as number)
                .then(e=>clickhaptic())
                .catch(s=>{
                    //console.log(s)
                })
            }} style={{
                marginHorizontal: 5
            }}>
                <Text>{option + " " + formatter.format(price)}</Text>
            </Pressable>
        </View>
    )
}

 // new check box for panel
const CheckBoxPanel = ({
    option,
    values,
    ct_id,
    i,
    id,
    price,
    pr_id,
    max,
    setValues
}: {
    id: number,
    values: any[]
    option: any,
    ct_id:string,
    price: number,
    i: number,
    setValues: any,
    pr_id?: string,
    max?: number
}) => {
    const { OptionsStore } = useStores()
    const [value, setValue] = useState(false)
    useEffect(() => {
       let ifexist = OptionsStore.list?.findIndex(s => s.id == String(id) && s.product_id == pr_id) != -1;
       setValue(ifexist)
        let dispose = onSnapshot(OptionsStore, (snap) => {
            let list  = snap.list?.filter(w=>w.product_id == pr_id)
            let exist = list?.findIndex(s => s.id == String(id)) != -1;
            setValue(exist)
            // console.log(snap.list);
        })
        return () => dispose();
    }, [])
    const progres = useSharedValue(0);
    const scale = useAnimatedStyle(() => {
        return {
            transform: [{
                scale: interpolate(progres.value, [0, 1], [1, .98], Extrapolate.CLAMP)
            }]
        }
    })
    const setProgress = (n: number) => {
        progres.value = withSpring(n, {
            stiffness: 150
        })
    }
    const ChangeStatus = () => {
        OptionsStore.addOption({
            id:String(id),
            category_id:String(ct_id),
            product_id:String(pr_id),
            name:option,
            price:price
        }, max as number)
        .then(e=>clickhaptic())
        .catch(s=>{
            //console.log(s)
        })
    }
    return (
        <Animated.View
            onTouchStart={() => setProgress(1)}
            onTouchEnd={() => setProgress(0)}
            style={[{
                height: 65,
                // width: "100%",
                // marginHorizontal: 16,
                flexDirection: "row",
                // justifyContent: "space-around",
                alignItems: "center",
                marginVertical: 10,
                backgroundColor: "#fff",
                borderRadius: 24,
                shadowColor: "#000",
                shadowOffset: {
                    width: 0,
                    height: 0,
                },
                shadowOpacity: .06,
                shadowRadius: 9,
                elevation: 10,
            }, scale]}>
            <SelectButtonPanel
                setActive={ChangeStatus}
                style={{
                    // backgroundColor: "#e2e2e2",
                    // padding: 5,
                    marginHorizontal: 10
                }}
                status={value} id={"l?.id"} />
            <Pressable style={{
                flexDirection: "column",
                flex: 1.2,
                backgroundColor: Colors.transparent,
                paddingHorizontal: 3,
                height: "100%",
                justifyContent: "center",
            }} onPress={ChangeStatus}>
                <Text
                    style={{
                        fontFamily: Fonts.regular,
                        fontWeight: "800",
                        fontSize: 16,
                        paddingBottom: 2,
                        color: "#000"
                    }}
                >
                    {option.toUpperCase()}
                </Text>
                <Text allowFontScaling={false} style={{
                    fontFamily: Fonts.regular,
                    fontSize: 12,
                    fontWeight: "600",
                    color: Colors.gray
                }}>
                    {"+ "+formatter1.format(price)}
                </Text>
            </Pressable>
        </Animated.View>
    )
  }
const styles = StyleSheet.create({
    checkbox: {
        width: 30,
        height: 30
    },
    listRadios: {
        width: width,
        paddingHorizontal:16,
        minHeight: 100,
        marginVertical: 10,
        //  backgroundColor:"#ccc",
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "flex-start"
    },
    listRadioTitle: {
        textAlign: "left",
        fontFamily: Fonts.regular,
        fontSize: 14,
        color: Colors.darkBlue,
        marginVertical: 5,
        flexWrap: "wrap"
        // marginHorizontal:3
    },
})