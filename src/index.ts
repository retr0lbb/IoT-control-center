import { tuyaClient, TuyaDeviceManager } from "./adapters/tuya.ts";

(async() => {
    const deviceMannager = new TuyaDeviceManager(tuyaClient);
    deviceMannager.connect()
})();