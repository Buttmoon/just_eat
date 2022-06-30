import React, { useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { clickhaptic, togglehaptic } from '../tools';
import ArrowDown from './buttons/ArrowDown'

interface Props {
    defaultItem?:{price:string, size:string},
    items:Array<{price:string, size:string}>,
    onchange: any
}

const Picker = ({items, defaultItem, onchange}: Props) => {
     const [showArrow, setShowArrow] = useState(true);
    //  const switcher = (v:{price:string, ml:string}) => {
    //     onchange(v);
    //  }
    const changeshowшtems = ()=>{
     setShowArrow((s)=>!s);
        clickhaptic()
    }
    return (
        <TouchableOpacity style={styles.picker} onPress={()=>setShowArrow(!showArrow)}>
            {!showArrow && <View style={[styles.items]}>
              {
                  items?.map((v,i)=>
                    <TouchableOpacity key={i} onPress={()=>{onchange(v); setShowArrow(!showArrow);}} style={styles.item}>
                        <Text>
                            {v.size}
                        </Text>
                    </TouchableOpacity>
                  )
              }
            </View>
            }
            {showArrow && <Text> {defaultItem?.size} </Text>}
            {showArrow && <ArrowDown color="#000" />}
        </TouchableOpacity>
    )
}
export const styles = StyleSheet.create({
    item:{
      borderRadius:5,
      borderColor:"#ccc",
      borderWidth:.5,
      color:"#e2e2e2",
      marginHorizontal:3,
      marginVertical:2,
      paddingHorizontal:4,
      paddingVertical:4
    },
    items:{
    //  width: 70,
    // backgroundColor:"#ccc",
    flex: 1,
     height:"100%",
     flexDirection:"row",
     justifyContent:"space-around",
     alignItems:"center"
    },
   picker:{
    flexDirection:"row",
     alignItems:"center",
     justifyContent:"center",
     width: 120,
     height: 30,
     marginLeft:10,
     overflow:"visible",
    //  backgroundColor:"#ccc" 
   }
})
export default Picker
