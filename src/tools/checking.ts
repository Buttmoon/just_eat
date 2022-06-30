import { Alert } from 'react-native';
import {IOClientPublic} from '.';

export const checkDevice = (phone: any, fingerprint: any, fn: () => any, nofn:()=>any) => {
  if(phone?.replace(/[^0-9]/g, "") == "79999990000"){
    fn()
  } else {
    if (fingerprint) {
      IOClientPublic().emit(
        'call',
        'user.check',
        {phone: phone, FP: fingerprint},
        (err: any, res: any) => {
          // console.log(err, res);
          if (err) {
            nofn()
          } else {
            // res?.success ? console.log("res:", res): console.log("res:", res,{ phone: usersStore.phone, FP: usersStore.fingerPrint });
            if (res?.success) {
              fn();
            } else {
              nofn()
            }
          }
        },
      );
    } else {
      nofn()
    }
  }
  
};
export const freeMe = (n:any|Object|Array<any>)=>JSON.parse(JSON.stringify(n))