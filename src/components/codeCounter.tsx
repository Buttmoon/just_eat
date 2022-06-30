import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native'
import { TextInput } from 'react-native-gesture-handler';
import { Colors, Fonts } from '../tools';

interface Props {
  count: number,
  resend: any,
  back?: any,
  errorstatus?:boolean
}

const CodeCounter = ({ count, resend, back, errorstatus }: Props) => {
  return (
    <View style={styles.COUNTER}>
      {errorstatus && <Text  allowFontScaling={false} style={styles.texterror}>Введен неверный код</Text>}
      {
        (count != 0) ? <Text allowFontScaling={false} style={styles.text}>Отправить новый код можно через {count} сек.</Text> :
          <TouchableOpacity onPress={resend}>
            <Text allowFontScaling={false} style={styles.text}>Получить новый код</Text>
          </TouchableOpacity>
      }
      {/* { &&<Text style={styles.textr}>Повторить</Text>} */}
      {/* <TouchableOpacity onPress={back}>
              { (count  == 0)&&<Text style={styles.textr}>Редактировать</Text>}
            </TouchableOpacity> */}
    </View>
  )
}
const { height, width } = Dimensions.get("screen");
const styles = StyleSheet.create({
  code: {

  },
  COUNTER: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    height:height*.1,
    width: Dimensions.get("screen").width * .85,
    paddingVertical: 14,
  },
  text: {
    color: "#779CC6",
    fontFamily:Fonts.regular,
    fontWeight:"600",
    fontSize:16
  },
  texterror: {
    color: Colors.scarletRed,
    fontFamily:Fonts.regular,
    fontWeight:"600",
    fontSize:16,
    paddingBottom:20
  },
  textr: {
    color: "#b8ccf1",
    fontFamily: Fonts.regular,
    fontSize: 14,
    left: 10
  }
});
export default CodeCounter
