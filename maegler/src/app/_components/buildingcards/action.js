export default async function fourHomes() {
    try {
        const response = await fetch(
            "https://dinmaegler.up.railway.app/homes?limit=4"
        );

        const homesData = await response.json();

        return homesData;

    } catch (err) {
        console.log(err);
        return null;
    }
}