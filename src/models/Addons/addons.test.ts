import { Addons, AddonsType, TypeAddons } from "./addons"

test("can be created", () => {
  const instance = Addons.create({} as TypeAddons)

  expect(instance).toBeTruthy()
})
