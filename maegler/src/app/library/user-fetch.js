"use server";

export async function userApi(token) {
    "use cache"
    console.log("something", token);
    const response = await fetch("https://dinmaegler.up.railway.app/users/me", {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`,
        },

    });





    if (!response.ok) {
        throw new Error("Kunne ikke få fat i user");
    }

    return await response.json();
}

