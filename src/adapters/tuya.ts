import { DeviceConnector } from "../core/devices/device-connector.ts";
import {TuyaContext} from "@tuya/tuya-connector-nodejs"
import { env } from "../lib/env.ts";

export const tuyaClient = new TuyaContext({
    accessKey: env.TUYA_CLIENT_ID,
    secretKey: env.TUYA_SECRET_KEY,
    baseUrl: "https://openapi.tuyaus.com"
})


export class TuyaDeviceManager implements DeviceConnector{
    client: TuyaContext
    
    constructor(client: TuyaContext){
        this.client = client
    }

    async connect(): Promise<void> {
        console.log(env)
        try{
            const response = await this.client.request({
                path: "/v1.0/devices",
                method: "GET"
            });

            if(!response || !response.success){
                throw new Error("Cant connect device")
            }

            console.log("Device Connected")
        }catch(err: any){
            console.error("Erro detalhado Tuya:", err.response?.data || err);
        }
    }

    async disconnect(): Promise<void> {
        throw new Error("Method not implemented.");
    }

}

