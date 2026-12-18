"use server"
import { redirect } from "next/navigation";
import serverFetch from "../../library/server-fetch";

import z from "zod";
export default async function action(prevState, formData) {
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");

    const schema = z.object({
        name: z.string().min(1, "ops, du har vist ikke angivet et navn :("),
        email: z.email("Hov, det vist ik' din email :(("),
        password: z.string().min(6, "whoops, din adgangskode skal mindst være 6 bokstaver/tal lang")
    });

    const validated = schema.safeParse({ name, email, password });

    if (!validated.success) {
        return {
            name,
            email,
            password,
            error: z.flattenError(validated.error).fieldErrors
        };
    }

    // console.log(validated.data);

    try {
        const bruger = await serverFetch({
            endpoint: "auth/register",
            method: "POST",
            body: { ...validated.data }
        })
        if (bruger.ok) {
            redirect("/login")
        }

    }
    catch (error) {
        console.log(error);
        return {
            name: validated.data.name,
            email: validated.data.email,
            password: validated.data.password,
            message: "Whoopsy daisy, noget gik galt :((((((((("
        }
    }

    return {
        name: "",
        email: "",
        password: "",
        message: "Tak for din tilmelding..."
    }
}