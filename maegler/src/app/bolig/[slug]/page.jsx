"use cache"
import { Suspense } from "react"
import NotFound from "../../not-found"

export const instant = false
async function fetchBolig(slug) {
    const res = await fetch(`https://dinmaegler.up.railway.app/homes/${slug}`)
    if (res.status === 404) {
        NotFound()
    }
    if (!res.ok) {
        throw new Error(`Failed to load post ${res.status}`)
    }
    return res.json()
}

async function Bolig({ slug }) {
    const bolig = await fetchBolig(slug)
    return (
        <>
            Test, 123
        </>
    )
}

export default async function waiting({ params }) {
    const { slug } = await params;
    return (
        <>
            <div>
                <Suspense fallback={<p>Loading...</p>}>
                    <Bolig slug={slug} />
                </Suspense>
            </div>
        </>
    )
}

