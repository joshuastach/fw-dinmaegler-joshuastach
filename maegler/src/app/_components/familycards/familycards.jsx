import "./familycards.css"

export default function FamilyCards() {
    return (
        <>
            <div className="card-container">
                <div className="card-wrapper">
                    <img src="/property 1.svg" alt="property icon" />
                    <p className="heading-card">Bestil et salgstjek</p>
                    <p className="card-text"><span className="capitalize">med</span> et <span className="capitalize">din mægler salgstjek</span> bliver du opdateret på værdien af din bolig.</p>
                </div>
                <div className="card-wrapper">
                    <img src="/maps-and-flags 1.svg" alt="" />
                    <p className="heading-card">74 butikker</p>

                    <p className="card-text"><span className="capitalize">hos din mægler</span> er din bolig til salg i alle vores 74 butikker, som er fordelt rundt om i <span className="capitalize"> danmark</span></p>
                </div>
                <div className="card-wrapper">
                    <img src="/customer (1) 1.svg" alt="customer icon" />
                    <p className="heading-card"><span className="capitalize">tilmeld</span> køberkartotek</p>
                    <p className="card-text"><span className="capitalize">når</span> du er tilmeldt vores køberkartotek, bliver du kontaktet iden en ny bolig bliver annonceret.</p>
                </div>
            </div>
        </>
    )
}