const API_BASE_URL = "https://dinmaegler.up.railway.app/"

export default async function serverFetch({ endpoint, method = "GET", body = undefined, authorization = undefined }) {
    const response = await fetch(API_BASE_URL + endpoint, {
        method,
        // body: JSON.stringify(body),
        // ...(method === "POST" && 'headers: { "Content-Type": "application/json"} '),
        // ...(method == "POST" && 'body: JSON.stringify(' + body + ')')
        ...(method === "POST" && {
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        }),
        ...((method === "DELETE" && authorization) && {
            headers: {
                authorization
            }
        })
    })

    console.log(response);

    if (!response.ok) {
        throw new Error("API_RESPONSE_NOT_OK")

    }

    const contentType = response.headers.get("content-type")
    if (contentType && contentType.includes("application/json"))
        // throw new Error("API_BODY_NOT_JSON");
        return await response.json();
    if (contentType && contentType.includes("text/plain"))
        return await response.text()
    return true
}