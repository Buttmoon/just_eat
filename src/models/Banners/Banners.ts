import { types, Instance, SnapshotOut } from 'mobx-state-tree';

const Banners = types.model({
    list: types.maybeNull(types.array(types.string)),
}).actions((self) => ({
    setBanners(payload: TypeBanners) {
      try {
        self.list = payload.list
      } catch (error) {
          console.warn(error);
      }
    },
}))
.views(self=>({
    Bannerslist(){
        return self.list || [
            "https://res.cloudinary.com/dupagadir/image/upload/s--EG-FVmH_--/c_scale,h_220,w_375/v1635789319/pimstea/e077fe2214784115377246507d79228a_slklvf.jpg",
            "https://res.cloudinary.com/dupagadir/image/upload/s--IQZFVhoY--/c_scale,h_220,w_375/v1635789408/pimstea/f1e76203941cc1b866ad3a84e23be8f6_kx3gid.jpg",
        ];
    }
}))

interface TypeBanners extends Instance<typeof Banners> { }
interface BannersType extends SnapshotOut<typeof Banners> { }
export { Banners, TypeBanners, BannersType };