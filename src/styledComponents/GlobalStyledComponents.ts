import { AppleButton } from "@invertase/react-native-apple-authentication";
import { Dimensions, TextProps } from "react-native";
import styled from "styled-components/native"
import { Colors, Fonts } from "../tools"
export const RegistrationBtn = styled.TouchableOpacity`
width: ${Dimensions.get("screen").width*.85}px;
height:60px;
background-color: ${(props)=>props.theme == "blue" ? Colors.blue : Colors.green } ;
border-radius: 100px;
display: flex;
justify-content: center;
align-items:center;
margin-top:20px;
`;
export const ApplyRegistrationBtn = styled(AppleButton)`
width: ${Dimensions.get("screen").width*.9}px;
height:60px;
background-color: ${(props)=>props.theme == "blue" ? Colors.blue : Colors.green } ;
border-radius: 100px;
display: flex;
justify-content: center;
align-items:center;
margin-top:20px;
`;
export const RegistrationText = styled.Text`
color: ${Colors.white};
font-family:${Fonts.regular};
font-size:17px;
font-weight: 800;
text-align:center;
`;
enum NormalTextType {
    small="13px",
    normal="17px",
    big="24px"
}
export const NormalText =  styled.Text<TextProps&{type?:string | "small" | "big" | "normal",
position?:"start" | "end" | "left" | "right" | "center" | "justify" | "match-parent"}>`
color: ${Colors.white};
font-family:${Fonts.regular};
font-size:${(props)=>{
    switch (props.type) {
        case "small":
            return NormalTextType.small;
        case "big":
            return NormalTextType.big;
        default:
            return NormalTextType.normal;
    }
} };
text-align:${(props)=>props.position ? props.position : "auto"};
margin: 10px auto;
width: 90%;
`;
export const CustomInput = styled.TextInput`
     border-color: ${Colors.lightBlue};
     border-width: 1px;
     border-radius: 100px;
     width: ${Dimensions.get("screen").width*.85}px;
     height:60px;
     padding-left: 20px;
     padding-right: 20px;
     font-family: ${Fonts.regular};
     font-weight:600;
     font-size: 17px;
     background-color: ${Colors.transparent};
`;
export const NormalTextName =  styled.Text<TextProps&{type?:string | "small" | "big" | "normal",
position?:"start" | "end" | "left" | "right" | "center" | "justify" | "match-parent", color?:string}>`
color: ${({color})=>color ? color : Colors.white};
font-family:${Fonts.regular};
font-size:16px;
font-weight:800;
text-align:${(props)=>props.position ? props.position : "auto"};
margin: 10px auto;
width: 90%;
`;
export const Tag = styled.Text<TextProps&any>`
    background-color: ${props => props.active ? Colors.darkBlue :Colors.transparent};
    justify-content:center;
    align-items:center;
    font-family: 'SF Pro Text';
    font-size: 11px;
    padding:5px 9px;
    text-align-vertical:center;
    text-align:center;
    font-weight:700;
    border: 2px solid ${props => props.active ? Colors.darkBlue :Colors.gray};
    color: ${props => props.active ? Colors.white :Colors.gray};
      border-radius: 100px;
`;
export const Section = styled.View`
    width:auto;
    height:auto;
`;