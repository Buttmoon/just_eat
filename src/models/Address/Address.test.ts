import { Addresses, AddressesType, TypeAddresses } from "./Address"

test("can be created", () => {
  const instance = Addresses.create({} as TypeAddresses)
  expect(instance).toBeTruthy()
})
