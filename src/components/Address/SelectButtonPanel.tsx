import { View, Text, TouchableWithoutFeedbackProps, ViewProps } from 'react-native'
import Svg, { SvgProps, G, Path, Defs, Circle } from "react-native-svg";
import React, { useEffect, useState } from 'react'
import { TouchableRipple } from 'react-native-paper';
import { useStores } from '../../models/rootStore';
import { TouchableWithoutFeedback } from 'react-native-gesture-handler';
import { clickhaptic, Colors, Shadows } from '../../tools';

type Props = {
    status?: boolean,
    id?: string,
    setActive:()=>void
}

const SelectButtonPanel = ({ id, status,setActive, ...props }: Props & ViewProps) => {
    
    // const { AddressStore } = useStores()
   
    return (
        <TouchableWithoutFeedback
            {...props}
            onPress={() => {
                setActive()
                clickhaptic();
            }}
        >
            {
                status ?
                    <SelectActive style={{
                        ...Shadows.regular
                    }} />
                    :
                    <SelectInactive />
            }
        </TouchableWithoutFeedback>
    )
}

export default SelectButtonPanel

/* SVGR has dropped some elements not supported by react-native-svg: filter */

function SelectActive({ size, ...props }: SvgProps & { size?: number }) {
    return (
        <Svg
            width={size || 37}
            height={size || 37}
            viewBox="0 0 37 37"
            fill="none"
            {...props}
        >
            <G x={2} y={2}>
                <Path
                    d="M0 16C0 7.163 7.163 0 16 0s16 7.163 16 16-7.163 16-16 16S0 24.837 0 16z"
                    fill="#fff"
                />
                <Path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M22.03 11.97a.75.75 0 010 1.06l-7 7a.75.75 0 01-1.06 0l-4-4a.75.75 0 111.06-1.06l3.47 3.47 6.47-6.47a.75.75 0 011.06 0z"
                    fill={Colors.glebcolor}
                />
                <Circle r={16}  x={16} y={16} stroke={Colors.glebcolor} strokeWidth={2} />
                {/* <Path
                    d="M16 30C8.268 30 2 23.732 2 16h-4c0 9.941 8.059 18 18 18v-4zm14-14c0 7.732-6.268 14-14 14v4c9.941 0 18-8.059 18-18h-4zM16 2c7.732 0 14 6.268 14 14h4c0-9.941-8.059-18-18-18v4zm0-4C6.059-2-2 6.059-2 16h4C2 8.268 8.268 2 16 2v-4z"
                    fill="#6FCF97"
                /> */}
            </G>
        </Svg>
    );
}

function SelectInactive({ size, ...props }: SvgProps & { size?: number }) {
    return (
        <Svg
            width={size || 37}
            height={size || 37}
            viewBox="0 0 37 37"
            fill="none"
            {...props}
        >
            <G x={2} y={2}>
                <Path
                    d="M0 16C0 7.163 7.163 0 16 0s16 7.163 16 16-7.163 16-16 16S0 24.837 0 16z"
                    fill="#F1F6FA"
                />
                {/* <Path
                    d="M16 31C7.716 31 1 24.284 1 16h-2c0 9.389 7.611 17 17 17v-2zm15-15c0 8.284-6.716 15-15 15v2c9.389 0 17-7.611 17-17h-2zM16 1c8.284 0 15 6.716 15 15h2c0-9.389-7.611-17-17-17v2zm0-2C6.611-1-1 6.611-1 16h2C1 7.716 7.716 1 16 1v-2z"
                    fill="#B3C6D6"
                /> */}
                <Circle r={16}  x={16} y={16} stroke="#b3c6d6" strokeWidth={1} />

            </G>
        </Svg>
    );
}

