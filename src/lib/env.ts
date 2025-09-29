const TUYA_SECRET_KEY = process.env.TUYA_SECRET_ID;
if(!TUYA_SECRET_KEY){
    throw new Error("TUYA_SECRET_KEY not found in environment")
}

const TUYA_CLIENT_ID = process.env.TUYA_CLIENT_ID;
if(!TUYA_CLIENT_ID){
    throw new Error("TUYA_CLIENT_ID not found in environment")
}

export const env = {
    TUYA_CLIENT_ID,
    TUYA_SECRET_KEY
}