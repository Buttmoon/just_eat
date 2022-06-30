/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import { NavigationContainer, useNavigation, useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Linking,
  StatusBar, Text,
} from 'react-native';
import {  createNavigationContainer, createAppContainer } from 'react-navigation';
import { Nointernet } from './components/noInternet';
import { RootStore, RootStoreProvider, setupRootStore, RootStoreSnapshot, useStores } from './models/rootStore';

import AppNavigator from './navigators';
import { ClearStorage } from './storage';
import { API_SOCKET_IO_URL, LoadData } from './tools';
//  const linking = {
//       prefixes: ['https://*.pimstea.com'],
//     };
const Index = createAppContainer(AppNavigator);

const App = ({navigation}:{navigation?:any}) => {
  // let route = useNavigation()
  const [rootStore, setRootStore] = useState<RootStore | undefined>(undefined)
  const [loaded, setLoading] = useState(false);
//   const useMount = (func:any) => useEffect(() => func(), []);

// const useInitialURL = () => {
//   const [url, setUrl] = useState(null);
//   const [processing, setProcessing] = useState(true);

//   useMount(() => {
//     const getUrlAsync = async () => {
//       // Get the deep link used to open the app
//       const initialUrl:any = await Linking.getInitialURL();

//       // The setTimeout is just for testing purpose
//       setTimeout(() => {
//         setUrl(initialUrl);
//         setProcessing(false);
//       }, 1000);
//     };

//     getUrlAsync();
//   });

//   return { url, processing };
// };
  useEffect(() => {
    // const ac = new AbortController();
    
    setImmediate(()=>{
          setupRootStore().then(setRootStore).then(async ()=>{
               try {
                const Loader = new LoadData(rootStore);
                Loader.load()
                .then((done:boolean)=>{
                 setLoading(done)
                //  console.log("loaded data");
                if(!rootStore?.usersStore.fingerPrint){
                  rootStore?.usersStore.setAvatar(null)
                } else {
                  // route.navigate({key:"Home"})
                }
                })
                .catch((err:any)=>{
                      Alert.alert("Problem Loading app data", "please address this issue to moderation throw Telegram bot")
                });
               } catch (error) {
                 console.info(error)
               }
            
          })
      })
      // return ()=>{
      //   ClearStorage()
      // }
    },[])
   
    // const { url: initialUrl, processing } = useInitialURL();
  return (
    <RootStoreProvider value={rootStore || {} as RootStore}>
       {loaded &&
       // <NavigationContainer linking={linking} fallback={<Text>Loading...</Text>}>
       <Index enableURLHandling uriPrefix={'pims://*'} />
      //  </NavigationContainer>
       }
       {/*Na pozge*/}
       {/* {!loaded && <Nointernet/>}r */}
    </RootStoreProvider>
  );
};

export default App;
