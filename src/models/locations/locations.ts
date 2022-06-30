import { types, Instance, SnapshotOut } from 'mobx-state-tree';
const Location = types.model({
    longitudee:types.string,
    latitude:types.string
})
const Locations = types.model({
    list:types.maybeNull(types.array(Location)),
}).actions((self)=>({
}))
.views((self)=>({
}))

interface TypeLocations extends Instance<typeof Locations> { }
interface LocationsType extends SnapshotOut<typeof Locations> { }
export { Locations };
export type { TypeLocations, LocationsType };
