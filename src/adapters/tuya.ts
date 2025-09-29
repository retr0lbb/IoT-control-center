import { DeviceConnector } from "../core/devices/device-connector";


export class TuyaAdapter implements DeviceConnector{
    constructor(apiKey: string){
        console.log(apiKey)
    }
    connect(): Promise<void> {
        throw new Error("Method not implemented.");
    }
    disconnect(): Promise<void> {
        throw new Error("Method not implemented.");
    }
}