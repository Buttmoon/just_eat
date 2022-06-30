import React from 'react'
import { View, Text, StyleSheet, Dimensions } from 'react-native'
import { TouchableOpacity } from 'react-native'
import { useStores } from '../models/rootStore'
import { Colors } from '../tools'

interface Props {
    setOpenDelete:React.Dispatch<React.SetStateAction<boolean>>
}

const PopUpOne = ({setOpenDelete}: Props) => {
    const { ordersStore } = useStores()
    const DeleteAll = ()=>{
        // setOpenDelete(false)
        ordersStore.ConcelOrders().then(()=>{
            setOpenDelete(false)
        })
    }
    return (
        <View style={styles.wrapper}>
            <View style={styles.pop}>
                <Text allowFontScaling={false} style={styles.title}>
                    Удалить все из корзины?
                </Text>
                <Text allowFontScaling={false} style={styles.subtitle}>
                    Если это не случайность, продолжайте
                </Text>
                <View style={styles.btngroup}>
                    <TouchableOpacity style={styles.annule} onPress={()=>setOpenDelete(false)}>
                        <Text allowFontScaling={false} style={styles.annuletxt}>
                            Отмена
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={DeleteAll} style={styles.delete}>
                        <Text allowFontScaling={false} style={styles.deletetxt}>
                            Удалить
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    title: {
        fontFamily: 'SF Pro Display',
        fontSize: 21,
        fontWeight: "bold",
        textAlign: "center",
        color: Colors.darkBlue,
        marginTop:20
    },
    subtitle: {
        fontFamily: 'SF Pro Display',
        fontSize: 13,
        marginVertical:5,
        fontWeight: "300",
        textAlign: "center",
        color: Colors.gray
    },
    btngroup: {
    width:317,
    marginVertical:20,
    flexDirection:"row",
    justifyContent:"space-around"
    },
    annule: {
        width: 122.5,
        height: 50,
        borderRadius: 100,
        borderWidth: 2,
        borderColor: Colors.gray,
        justifyContent: "center",
        alignItems: "center"
    },
    annuletxt: {
        fontFamily: 'SF Pro Display',
        fontSize: 15,
        fontWeight: "bold",
        // textAlign: "center",
        color: Colors.gray,
        // textAlignVertical:"center"
    },
    delete: {
        width: 122.5,
        height: 50,
        borderRadius: 100,
        borderWidth: 2,
        borderColor: Colors.darkBlue,
        backgroundColor: Colors.darkBlue,
        justifyContent: "center",
        alignItems: "center"
    },
    deletetxt: {
        fontFamily: 'SF Pro Display',
        fontSize: 15,
        fontWeight: "bold",
        textAlign: "center",
        color: Colors.white
    },
    wrapper: {
        position: "absolute",
        top: 0,
        left: 0,
        width: Dimensions.get("screen").width,
        height: Dimensions.get("screen").height,
        backgroundColor: "#44444450",
        justifyContent: "center",
        alignItems: "center"
    },
    pop: {
        height: 183,
        width: Dimensions.get("screen").width-20,
        borderRadius: 24,
        backgroundColor: "#fff",
        justifyContent:"center",
        alignItems:"center",
        flexDirection: "column",
        shadowOffset:{
            width:.1,
            height:.1
        },
        shadowColor:"#44444430",
        shadowOpacity:.2,
        shadowRadius:100
    }
})
export default PopUpOne
