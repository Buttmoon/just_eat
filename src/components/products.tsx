import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, Image, ImageURISource, Dimensions } from 'react-native'
import { ScrollView } from 'react-native'
import { useStores } from '../models/rootStore'
import { Section } from '../styledComponents'
import Catalog from './sections/Catalog'
import SectionHeader from './sections/SectionHeader'

interface Props {
    openPanel:(item:any)=>void,
    navigation:any,
    setDataLayout:React.Dispatch<React.SetStateAction<any[]>>
}
const Banner = ({uri}:ImageURISource) => (
    <Image source={{uri}}  style={styles.banner}/>
)

const Products = ({openPanel, navigation, setDataLayout}: Props) => {
    const { catalogsStore,BannersStore } = useStores()
    return (
      <View style={styles.sections}>
            {
                (catalogsStore.Catalogslist() ? catalogsStore.Catalogslist() : []).map((S,i)=>{
                   return (
                       <Section key={i} onLayout={(event)=>{
                        const layout = event.nativeEvent.layout;
                        setDataLayout((s:any[])=>[...s,{y:layout.y+ 100, name:S.name}]);
                    }}>
                         { i > 0 && <Banner uri={(BannersStore.Bannerslist()?BannersStore.Bannerslist():[])[i-1]} />}
                       <SectionHeader title={S.name} />
                       <Catalog openPanel={openPanel} setDataLayout={setDataLayout} products={S.products} navigation={navigation}/>
                     </Section>
                   ) 
                })
            }
      </View>
    )
}
const styles = StyleSheet.create({
    sections:{
     width: Dimensions.get("screen").width*.9,
     alignSelf:"center",
    //  height: "auto",
    // height: 200,
     alignItems:"center"
    },
    banner:{
      width: Dimensions.get("screen").width,
      height: 200,
      marginBottom:16
    }
})
export default Products
