interface TuyaControllOptions<T>{
    getDeviceData(): Promise<T>
}