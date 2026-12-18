// "use server";

// export async function createBrugerApi(brugerData) {
//     const response = await fetch("https://dinmaegler.up.railway.app/auth/register", {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             // Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(brugerData),
//     });

//     if (!response.ok) {
//         throw new Error("Kunne ikke oprette bruger");
//     }

//     return await response.json();
// }