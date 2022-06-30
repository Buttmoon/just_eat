import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

const options = {
  //   enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};
export const Shadows = {
  regular: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: .06,
    shadowRadius: 12,

    elevation: 10
  },
  textRegular: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: .1,
    shadowRadius: 12,

    elevation: 10
  },
  header: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: .1,
    shadowRadius: 12,

    elevation: 10
  },
  light: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: .01,
    shadowRadius: 4,
    paddingBottom: 16,
    elevation: 10
  }
}
export const placeholder = require("../assets/placeholder.gif");
export const Colors = {
  glebcolor:"#13202F",
  lightgray:"#e0e0e0",
  darkBlue: '#13202F',
  green: '#27AE60',
  blue: '#2D9CDB',
  transparent: 'transparent',
  white: '#ffffff',
  lightBlue: '#779CC6',
  gray: '#98A0A9',
  red: '#EB5757',
  biskyBlue: '#4390E6',
  scarletRed: "#C72129"
};
export const Fonts = {
  regular: 'SF Pro Display',
  bold: 'SF Pro Text',
  heavyD: 'SF Pro Display',
  Heavy: 'SF Pro Text Heavy'
};
export const UNITS = {
  min: 'мин',
  rub: '₽',
};
export const togglehaptic = () =>
  ReactNativeHapticFeedback.trigger('selection', options);
export const clickhaptic = () =>
  ReactNativeHapticFeedback.trigger('effectClick', options);

export const API_SOCKET_IO_URL = 'wss://s1-pimstea.ru';
export const DEV_API_SOCKET_IO_URL = 'wss://dev.s1-pimstea.ru';
export const CDN_GETTER = (W: number, name: string, H: number) =>
  `https://cdn.s1-pimstea.ru/crop?width=${W}&height=${H}&quality=60&gravity=smart&file=${name}`;
export const formatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',

  // These options are needed to round to whole numbers if that's what you want.
  //minimumFractionDigits: 0, // (this suffices for whole numbers, but will print 2500.10 as $2,500.1)
  // maximumFractionDigits: 0, // (causes 2500.99 to be printed as $2,501)
});
export const formatter1 = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',

  // These options are needed to round to whole numbers if that's what you want.
  //minimumFractionDigits: 0, // (this suffices for whole numbers, but will print 2500.10 as $2,500.1)
  maximumFractionDigits: 0, // (causes 2500.99 to be printed as $2,501)
});
export const formatter0 = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',

  // These options are needed to round to whole numbers if that's what you want.
  minimumFractionDigits: 0, // (this suffices for whole numbers, but will print 2500.10 as $2,500.1)
  //maximumFractionDigits: 0, // (causes 2500.99 to be printed as $2,501)
});
export const RussionDate = new Intl.DateTimeFormat('ru-RU', { dateStyle: "medium", timeStyle:"short" })
export const GEOCODER_API_ENDPOINT = (lat: string, long: string) =>
  `https://names.s1-pimstea.ru/r/${lat}/${long}.js`;
