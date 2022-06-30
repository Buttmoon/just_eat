import { Shops, ShopsType, TypeShops } from "./Shop"

test("can be created", () => {
  const instance = Shops.create({} as TypeShops)
  expect(instance).toBeTruthy()
})
