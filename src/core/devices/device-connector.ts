export interface DeviceConnector{
    connect(): Promise<void>
    disconnect(): Promise<void>
}