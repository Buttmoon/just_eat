import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native'
import ShowAll from '../buttons/ShowAll'

interface Props {
    title:string
}

const SectionHeader = ({title}: Props) => {
    return (
        <View style={styles.header}>
            <Text allowFontScaling={false} style={styles.title}>{title}</Text>
            {/* <TouchableOpacity>
                <ShowAll />
            </TouchableOpacity> */}
        </View>
    )
}
const styles = StyleSheet.create({
    header:{
        width:Dimensions.get("screen").width*.9,
        height:25,
        alignSelf:"center",
        display: "flex",
        flexDirection:"row",
        justifyContent:"space-between",
        marginTop:5,
        marginBottom:5
    },
    title:{
        fontFamily:"SF Pro Display",
        fontSize:20,
        fontWeight:"bold"
    }
})
export default SectionHeader
