import { Locations, LocationsType, TypeLocations } from "./locations"

test("can be created", () => {
  const instance = Locations.create({} as LocationsType)
  expect(instance).toBeTruthy()
})
