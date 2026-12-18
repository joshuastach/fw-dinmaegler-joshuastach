import Link from "next/link";
import "./buildingcards.css";

export default function BuildingCards({ data }) {
    return (
        <>
            <div className="building-container">
                {
                    data?.map((building) => {
                        console.log(building);

                        return (
                            <div className="building-card" key={building.id}>
                                <Link href={`/bolig/${building.slug}`} >
                                    <img src={`https://dinmaegler.up.railway.app/file-bucket` + building.thumbnail.path} alt="thumbnail of house" />

                                    <section className="building-context" >
                                        <h3>
                                            {building.address1}
                                        </h3>

                                        <p className="building-text" key={building.postalcode + building.type}>
                                            {building.postalcode} {building.city}
                                        </p>
                                        <p className="type-building" key={building.type + building.id}>
                                            {building.type} * <span className="capitalize">ejerudgift:</span> {building.cost} kr.
                                        </p>
                                        <div className="room-cost">
                                            <p><span className={`capitalize box ${building.energylabel}`} key={building.energylabel + building.id}>{building.energylabel}</span>{building.rooms} værelser * {building.livingspace}m^2</p>
                                            <p><span className="capitalize" key={building.cost + building.id}>kr.</span>{building.price}</p>
                                        </div>
                                    </section>
                                </Link>
                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}