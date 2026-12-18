"use server"
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import z from "zod";


const loginSchema = z.object({
    email: z.email("Hov, det vist ik' din email :(("),
    password: z.string().min(6, "whoops, din adgangskode skal mindst være 6 bokstaver/tal lang")
})



export async function loginAction(previousState, formData) {

    // console.log("halløj", formData);


    const { email, password } = Object.fromEntries(formData)
    const result = loginSchema.safeParse({ email, password })

    if (!result.success) {
        console.log(z.flattenError(result.error).fieldErrors);
        return {
            values: {
                email, password
            },
            errors: z.flattenError(result.error).fieldErrors
        }
    }


    const response = await fetch("https://dinmaegler.up.railway.app/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    })

    if (!response.ok) {
        return {
            values: { email, password },
            errors: {
                forms: ["forkert email eller adgangskode"]
            }
        }
    }

    const data = await response.json();
    // console.log(data);

    const cookieStore = await cookies();

    cookieStore.set("token", data.user.accessToken, {
        maxAge: 15000,
        sameSite: "strict",
        httpOnly: true
    });

    cookieStore.set("validUntil", data.user.validUntil);
    if (response.ok) {

        redirect("/")
    }
    return {
        values: {
            email,
            password: ""
        },
        errors: undefined,
        success: true
    };

}
