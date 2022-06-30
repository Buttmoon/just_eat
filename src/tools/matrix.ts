/**
 * @param start:position ! {lat,lang}
 * @param end:position ! {lat,lang}
 *  fetch -> https://app.s1-pimstea.ru/table/v1/driving/37.353835,55.859623;37.361565,55.835360?annotations=distance
 */
interface position {
    lat:number|string,
    long:number|string
}
export const calculateDistance = (start:position,end:position)=>{
    return new Promise(async (resolve, reject)=>{
        let { json, ok ,status } = await fetch(`https://app.s1-pimstea.ru/table/v1/driving/${start.long},${start.lat};${end.long},${end.lat}?annotations=distance`);
        let data = await json();
        if(ok) resolve(data);
        reject(status)
    })
}