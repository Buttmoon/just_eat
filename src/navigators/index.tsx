import { CodeVerification } from '../screens/CodeVerification';
import Registration from '../screens/Registration';
import Regup from "../screens/Regup";
import Home from "../screens/Home";
import Detail from '../screens/Detail';
import Profile from '../screens/Profile';
import Map from "../screens/Map"
import Orders from '../screens/Orders';
import Order2 from '../screens/Order2';
import OrderFollow from '../screens/OrderFollow';
import React from 'react';
import { withNavigation } from "react-navigation"
import Animated, { Easing } from 'react-native-reanimated';
import { enableScreens } from 'react-native-screens';
import Map2 from '../screens/MapScreen';
import { createSharedElementStackNavigator } from "react-navigation-shared-element/build/v4";
import { TransitionSpecs } from 'react-navigation-stack';
import { Colors } from '../tools';
import Bonus from '../screens/Bonus';
import History from '../screens/History';
//import NewMap from '../screens/newMap';
import OrderFollowAtPlace from '../screens/OrderFollowAtPlace';
import EditCountPage from '../screens/EditCountPage';
import CheckDetail from '../screens/CheckDetail';

const Navigator = createSharedElementStackNavigator(
  {
    /*     Map: {
          screen: withNavigation(Map)
        }, */
    editprofile: {
      screen: withNavigation(EditCountPage)
    },
    CheckDetail: {
      screen: withNavigation(CheckDetail)
    },
     Map: {
      screen: withNavigation(Map2)
    },
    OrderFollow: {
      screen: withNavigation(OrderFollow)
    },
    OrderFollow2: {
      screen: withNavigation(OrderFollowAtPlace)
    },
    Order2: {
      screen: withNavigation(Order2),
    },
    Profile: {
      screen: withNavigation(Profile)
    },
    Detail: {
      navigationOptions:{
        transitionSpec:{
          open:TransitionSpecs["TransitionIOSSpec"],
          close:TransitionSpecs["TransitionIOSSpec"]
        },
        cardStyle:{
          opacity:1,
          backgroundColor:"#ffffff00"
        }
      },
      screen: withNavigation(Detail)
    },
    Home: {
      screen: withNavigation(Home)
    },
    Regup: {
      screen: withNavigation(Regup)
    },
    History: {
      screen: withNavigation(History)
    },
    Bonus: {
      screen: withNavigation(Bonus)
    },
    Registration: {
      screen: withNavigation(Registration)
    },
    CodeVerification: {
      screen: withNavigation(CodeVerification)
    },
    Orders: {
      screen: withNavigation(Orders)
    }
  },
  {
    initialRouteName: "Registration",
    headerMode: "none",
    mode:"modal",
    defaultNavigationOptions:{
      
    }
}
);
class SharedElements extends React.Component {
  static router = Navigator.router;
  render() {
    const { navigation } = this.props as any;
    return (
      <Navigator  navigation={navigation} />
    );
  }
}
export default SharedElements;
