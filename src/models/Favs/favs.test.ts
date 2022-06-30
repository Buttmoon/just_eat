import { Favs, TypeFavs, FavsType } from "./favs"

test("can be created", () => {
  const instance = Favs.create({} as FavsType)

  expect(instance).toBeTruthy()
})
