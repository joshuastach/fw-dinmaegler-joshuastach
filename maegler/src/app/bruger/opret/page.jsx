"use client";
import { useActionState, useEffect } from "react";
import action from "./opret-action";
import "./opret.css";
export default function Opret() {
    const [formState, formAction, pending] = useActionState(action, { name: "", email: "", password: "" });

    useEffect(function () {
        console.log(formState);

    }, [
        formState
    ])
    return (
        <>
            <div className="form-container">
                <p className="form-head">Opret bruger hos <span className="form-head__span">din mægler</span></p>
                <form className="form-wrapper" action={formAction}>
                    <div className="input">
                        <label>Fulde Navn</label>
                        <input type="text" id="name" name="name" required placeholder="Fulde navn" />
                    </div>
                    <div className="input">
                        <label>Email adresse</label>
                        <input type="text" id="email" name="email" required placeholder="Email adresse" />
                    </div>
                    <div className="input">
                        <label>Password</label>
                        <input type="password" id="password" name="password" required placeholder="Password" />
                    </div>
                    <div className="input">
                        <label>Bekræft password</label>
                        <input type="password" id="password" name="password" required placeholder="Bekræft password" />
                    </div>
                    <button type="submit" className="create-button">Opret bruger</button>
                </form>
            </div>
        </>
    )
}