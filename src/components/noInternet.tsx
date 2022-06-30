import * as React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, DevSettings } from 'react-native';
import { Colors, Fonts } from '../tools';

export interface NointernetProps {
}

export function Nointernet (props: NointernetProps) {
    const reload = ()=>{
     DevSettings?.reload();
    }
    return (
      <View style={styles.wrapper}>
         <Text allowFontScaling={false}  style={styles.errortext}>Ошибка сети!</Text>
        <TouchableOpacity onPress={reload} style={styles.btn}>
            <Text allowFontScaling={false} style={styles.btntext}>
              перезагрузить
            </Text>
        </TouchableOpacity>
      </View>
    );
}
const styles = StyleSheet.create({
    wrapper:{
      flex:1,
      justifyContent:"center",
      alignItems:"center",
      backgroundColor:Colors.darkBlue
    },
    errortext:{
      fontFamily:Fonts.regular,
      fontSize:16,
      color:Colors.white,
      marginVertical:30
    },
    btn:{
       width:Dimensions.get("screen").width*.5,
       height:30,
       borderRadius:5,
       backgroundColor:Colors.biskyBlue,
       justifyContent:"center",
       alignItems:"center"
    },
    btntext:{
       fontFamily:Fonts.bold,
       fontSize:15,
       color:Colors.white,
       textAlign:'center',
       textAlignVertical:"center"
    }
})
