import { BannersType, Banners, TypeBanners } from "./Banners"

test("can be created", () => {
  const instance = Banners.create({} as TypeBanners)

  expect(instance).toBeTruthy()
})
