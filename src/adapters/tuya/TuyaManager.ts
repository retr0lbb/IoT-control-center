import { DeviceConnector } from "../../core/devices/device-connector.ts";
import {TuyaContext} from "@tuya/tuya-connector-nodejs"
import { env } from "../../lib/env.ts";
import { TuyaControllOptions } from "./tuya-controll-options.ts";


export class TuyaDeviceManager<T> implements TuyaControllOptions<T>{
    client: TuyaContext
    
    constructor(client: TuyaContext){
        this.client = client
    }

    getDeviceData(): Promise<T> {
        throw new Error("Method not implemented.");
    }

}

