"use server"
import { cookies } from "next/headers";
import { userApi } from "../library/user-fetch";
// buy my cookies here



export async function cookieGet() {

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    const validUntil = cookieStore.get("validUntil")?.value;
    console.log("token from action", token);



    validdateUserCookie(token, validUntil);




    const userData = await userApi(token)
    // console.log("yayyyy", userData);




}

async function validdateUserCookie(token, validUntil) {
    "use cache"
    if (!token) {
        console.log("dont have token");

    }
    const expires = Number(validUntil);
    if (!validUntil || Number.isNaN(expires) || expires < Date.now()) console.log("expired");

}