import Ean from 'ean-generator';
export function randomIntFromInterval(min:number, max:number) { // min and max included 
    return Math.floor(Math.random() * (max - min + 1) + min)
}
export const eancode = (size:number)=>{
    let ean = new Ean(["460", "461", "462","463", "464", "465","466", "467", "468","469"])
return ean.create({countryCode: randomIntFromInterval(460, 469).toFixed(), vendorEan: '9704009366'})
}