// import io from "socket.io-client";
// import { API_SOCKET_IO_URL } from ".";
// export interface UserPayload {
//     type:string;
//     phone:number;
//     username:string;
// }
// export class Client {
//     private fingerPrint:any;
//     constructor(fingerPrint?:any){
//      this.fingerPrint = fingerPrint;
//     }
//     public private(){
//         return io(`${API_SOCKET_IO_URL}/client`, {
//             query:this.fingerPrint
//         });
//     }
//     public public(){
//         return io(`${API_SOCKET_IO_URL}/login`);
//     }
// }
// • NEW — новая сессия;
// • FORMSHOWED — показ формы привязки карты;
// • 3DS_CHECKING — отправка пользователя на проверку 3DS
// • 3DS_CHECKED — пользователь успешно прошел проверку 3DS;
// • LOOP_CHECKING — пользователь отправлен на проверку блокирования рандомной
// суммы;
// • LOOP_CHECKED — пользователь успешно прошел проверку блокирования
// рандомной суммы;
// • AUTHORIZING — блокировка 1 рубля;
export enum paymentstatus {
    CHECKING="3DS_CHECKING",
    CHECKED="3DS_CHECKED",
    LOOP_CHECKING="LOOP_CHECKING",
    LOOP_CHECKED="LOOP_CHECKED",
    AUTHORIZING="AUTHORIZING",
    FORMSHOWED="FORMSHOWED",
    NEW="NEW",
    AUTHORIZED="AUTHORIZED",
    COMPLETED="COMPLETED",
    REJECTED="REJECTED"
}
export enum paymentstatusApple {
    OK="CONFIRMED"
}
var performance:any;
function makeid(length:number) {
    var result           = '';
    var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var charactersLength = characters.length;
    for ( var i = 0; i < length; i++ ) {
      result += characters.charAt(Math.floor(Math.random() * 
 charactersLength));
   }
   return result;
}
function makeOrderId() {
    var result           = '';
    var characters       = '0123456789';
    var charactersLength = characters.length;
    for ( var i = 0; i < 8; i++ ) {
      result += characters.charAt(Math.floor(Math.random() * 
 charactersLength));
   }
//    return result.slice(0,5)+":"+result.slice(6,8);
      return result.slice(0,5)+result.slice(6,7);

}
function generateUUID() { // Public Domain/MIT
    var d = new Date().getTime();//Timestamp
    var d2 = ((typeof performance !== 'undefined') && performance.now && (performance.now()*1000)) || 0;//Time in microseconds since page-load or 0 if unsupported
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        var r = Math.random() * 16;//random number between 0 and 16
        if(d > 0){//Use timestamp until depleted
            r = (d + r)%16 | 0;
            d = Math.floor(d/16);
        } else {//Use microseconds since page-load if supported
            r = (d2 + r)%16 | 0;
            d2 = Math.floor(d2/16);
        }
        return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
}
function generateOrderId() { // Public Domain/MIT
    var d = new Date().getTime();//Timestamp
    var d2 = ((typeof performance !== 'undefined') && performance.now && (performance.now()*1000)) || 0;//Time in microseconds since page-load or 0 if unsupported
    return 'xxxx:yy'.replace(/[xy]/g, function(c) {
        var r = Math.random() * 9;//random number between 0 and 16
        if(d > 0){//Use timestamp until depleted
            r = (d + r)%16 | 0;
            d = Math.floor(d/16);
        } else {//Use microseconds since page-load if supported
            r = (d2 + r)%16 | 0;
            d2 = Math.floor(d2/16);
        }
        return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
}
export {generateUUID, generateOrderId, makeid, makeOrderId}