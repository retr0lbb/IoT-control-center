import { TuyaContext } from "@tuya/tuya-connector-nodejs";
import { env } from "../../lib/env.ts";

export const tuyaClient = new TuyaContext({
    accessKey: env.TUYA_CLIENT_ID,
    secretKey: env.TUYA_SECRET_KEY,
    baseUrl: "https://openapi.tuyaus.com"
})