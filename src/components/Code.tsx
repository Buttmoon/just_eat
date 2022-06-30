import * as React from "react";
import { TextInput ,StyleSheet, View} from "react-native";
import Svg, { SvgProps, Rect, ForeignObject } from "react-native-svg";
interface Props {
    code?:string
}
function Code({code}: SvgProps&Props) {
  return (
      <View style={styles.wrapper}>
    <Svg
      width={311}
      height={60}
      fill="none"
      style={styles.svg}
    >
      <Rect
        x={0.5}
        y={0.5}
        width={70.75}
        height={59}
        rx={23.5}
        stroke="#779CC6"
      />
      <Rect
        x={80.25}
        y={0.5}
        width={70.75}
        height={59}
        rx={23.5}
        stroke="#779CC6"
      />
      <Rect
        x={160}
        y={0.5}
        width={70.75}
        height={59}
        rx={23.5}
        stroke="#779CC6"
      />
      <Rect
        x={239.75}
        y={0.5}
        width={70.75}
        height={59}
        rx={23.5}
        stroke="#779CC6"
      />
      
    </Svg>
    <TextInput 
            allowFontScaling={false}
            value={code}
            placeholder="0000"
            maxLength={4}
            textBreakStrategy="highQuality"
            placeholderTextColor="#fff"
            keyboardType="number-pad"
            dataDetectorTypes="all"
            textContentType="oneTimeCode"
            autoComplete={"sms-otp"}
            style={styles.code}
            />
    </View>
  );
}
const styles = StyleSheet.create({
    wrapper:{
     position: "relative",
     width: 311,
     height: 60,
     marginVertical:15
    },
    svg:{
    position: "absolute",
    top: 0,
    left: 0
    },
    code:{
        position: "absolute",
        top: 0,
        left: 0,
        color: "#fff",
        width: 311,
        display: "flex",
        justifyContent:"center",
        alignItems:"center",
        zIndex:99,
        fontSize:20,
        // paddingLeft:10,
        letterSpacing:311/5,
        // lineHeight:60,
        textAlignVertical:"center",
        textAlign:"center",
      },
})
export default Code;