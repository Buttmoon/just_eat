import * as React from "react";
import {StyleSheet, TouchableOpacity } from "react-native";
import Svg, { SvgProps, Rect, G, Path, Defs } from "react-native-svg";
/* SVGR has dropped some elements not supported by react-native-svg: filter */

function AddFav(props: SvgProps) {
  return (
    <TouchableOpacity style={styles.btn} >
        <Svg
          width={72}
          style={styles.svg}
          height={72}
          fill="none"
        //   xmlns="http://www.w3.org/2000/svg"
          {...props}
        >
          <Rect width={72} height={72} rx={12} fill="#F1F6FA" />
          <G>
            <Rect x={24} y={24} width={24} height={24} rx={12} fill="#fff" />
            <Path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M36.75 31a.75.75 0 00-1.5 0v4.25H31a.75.75 0 000 1.5h4.25V41a.75.75 0 001.5 0v-4.25H41a.75.75 0 000-1.5h-4.25V31z"
              fill="#4390E6"
            />
          </G>
          <Defs></Defs>
        </Svg>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
    svg:{
     
    },
    btn:{
     width:66,
     height: 66,
     marginHorizontal:10,
    alignSelf:"center"
    }
})
export default AddFav;