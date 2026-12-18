import "./search.css"

export default function Search() {
    return (
        <>
            <div className="search-container">
                <section className="context-search">
                <h2 className="heading">
                    <span className="capitalize">søg</span> efter din drømmebolig
                </h2>
                <div className="search-wrapper">
                    <div className="search-headingtwo">
                        <p className="search-shops"><span className="capitalize">søg</span> bland 158 til salg i 74 butikker</p>
                        <span className="blue-line"></span>
                    </div>
                    <p className="what-building"><span className="capitalize">hvad</span> skal din næste bolig indeholde</p>
                    <form action="" className="search-form">
                        <input type="text" placeholder="Søg på fx. glaskeramisk komfur, bryggers, kælder eller lignende" />
                        <button type="submit">Søg</button>
                    </form>
                </div>
            </section>
            </div>
        </>
    )
}