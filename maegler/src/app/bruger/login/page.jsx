"use client"

import Link from "next/link";
import { useActionState } from "react";
import { loginAction } from "./action";
import "./login.css";
const initalState = {
    values: {
        email: "",
        password: "",
    },
    errors: undefined
}

export default function Login() {
    const [state, formAction, isPending] = useActionState(loginAction, initalState)


    if (state?.errors) console.log(state.errors)
    return (
        <>
            <div className="form-container">
                <p className="log-ind form-head">Log ind på din konto</p>
                <form action={formAction} className="form-wrapper">
                    <div className="input">
                        <label>email</label>
                        <input type="text" name="email" id="email" required defaultValue={state.values?.email || ""} placeholder="Email" />
                        {state.errors?.email?.[0] && <p>{state.errors.email[0]}</p>}
                    </div>
                    <div className="input">
                        <label>password</label>
                        <input type="password" name="password" id="password" required defaultValue={state.values?.password || ""} placeholder="Password" />
                        {state.errors?.password?.[0] && <p>{state.errors.password[0]}</p>}
                        {state.errors?.forms?.[0] && <p>{state.errors.forms[0]}</p>}
                    </div>
                    <button type="submit" className="input-button" disabled={isPending}>{isPending ? "Logger Ind" : "Log Ind"}</button>
                    <p><span>log</span> ind med</p>
                    <div className="corp-container">
                        <p className="corp-box g">
                            <span className="corp-title capitalize">
                                google
                            </span>
                        </p>
                        <p className="corp-box f">
                            <span className="corp-title capitalize">
                                facebook
                            </span>
                        </p>
                        <p className="corp-box t">
                            <span className="corp-title capitalize">
                                twitter
                            </span>
                        </p>
                    </div>
                    <p className="log-ind"><span>har</span> du ikke en konto? <Link href="./opret" className="opret"><span>opret</span> bruger.</Link></p>
                </form>
            </div>
        </>
    )
}