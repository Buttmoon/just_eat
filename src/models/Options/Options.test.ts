import { TypeOptions, OptionsType, Options } from "./Options"

test("can be created", () => {
  const instance = Options.create({} as TypeOptions)

  expect(instance).toBeTruthy()
})
