import { ImageURISource } from "react-native";

export enum LocationSlogan {
    metres = "метров",
    kilo = "км"
}

export interface LocationPr {
    distance: string,
    status:boolean,
    id:string,
    location: string,
    image:ImageURISource | any,
    open: string,
    unit: LocationSlogan,
    colse: string,
}

export const _DemoListLocations = [
    {
        status:false,
        image:"https://res.cloudinary.com/dxjubrqnd/image/upload/v1645710647/pimstea/Pims__%D0%A3%D1%81%D0%B0%D1%87%D0%B5%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_3_mungpw.jpg",
        id:"090001",
        distance: "300",
        location: "Усачёвский рынок",
        open: "10:00",
        unit: LocationSlogan.metres,
        colse: "23:00"
    },
    {
        status:false,
        id:"090002",
        image:"https://res.cloudinary.com/dxjubrqnd/image/upload/v1645710631/pimstea/Pims__%D0%95%D0%B2%D1%80%D0%BE%D0%BF%D0%B5%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_gpstjn.jpg",
        distance: "3.5",
        unit: LocationSlogan.kilo,
        location: "ТЦ Европейский",
        open: "10:00",
        colse: "23:00"
    },
    {
        status:false,
        image:"https://res.cloudinary.com/dxjubrqnd/image/upload/v1645710644/pimstea/Pims__%D0%A6%D0%B5%D0%BD%D1%82%D1%80%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9_3_ha8ohx.jpg",
        id:"090003",
        distance: "5",
        location: "Центральный рынок",
        open: "10:00",
        unit: LocationSlogan.kilo,
        colse: "23:00"
    },
    {
        status:false,
        id:"090004",
        image:"https://res.cloudinary.com/dxjubrqnd/image/upload/v1645710648/pimstea/Pims__%D0%90%D0%B2%D0%B8%D0%B0%D0%BF%D0%B0%D1%80%D0%BA_5_htln0d.jpg",
        distance: "5.4",
        location: "ТЦ Авиапарк",
        open: "10:00",
        unit: LocationSlogan.kilo,
        colse: "23:00"
    },
    {
        status:false,
        id:"090005",
        image:"https://res.cloudinary.com/dxjubrqnd/image/upload/v1645710627/pimstea/Pims_HIDE_7_nwaqtw.jpg",
        distance: "7",
        location: "Hide Gallery",
        open: "10:00",
        unit: LocationSlogan.kilo,
        colse: "23:00"
    },
    {
        status:false,
        id:"090006",
        image:"https://res.cloudinary.com/dxjubrqnd/image/upload/v1645710637/pimstea/Pims__%D0%92%D0%BE%D0%BA%D1%80%D1%83%D0%B3_%D1%81%D0%B2%D0%B5%D1%82%D0%B0_4_eqyxwp.jpg",
        distance: "7",
        location: "Вокруг света",
        open: "10:00",
        unit: LocationSlogan.kilo,
        colse: "23:00"
    }
]

