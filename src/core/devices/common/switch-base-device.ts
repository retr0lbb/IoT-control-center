interface SwitchBaseDevice<T>{
    on(): Promise<void>,
    off(): Promise<void>,
    getStatus(): Promise<T>
}