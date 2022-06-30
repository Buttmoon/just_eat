import { Configs, ConfigsType, TypeConfigs, TypeDelivery} from "./config"

test("can be created", () => {
  const instance = Configs.create({} as ConfigsType)

  expect(instance).toBeTruthy()
})
