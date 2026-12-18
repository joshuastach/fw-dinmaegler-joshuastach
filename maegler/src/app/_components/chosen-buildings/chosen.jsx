import BuildingCards from "../buildingcards/buildingcards";
import "./chosen.css";

export default function ChosenBuildings({ homesData }) {
    return (
        <>
            <section className="heading-chosen">
                <h2 className="capitalize head-chose">
                    udvalgte boliger
                </h2>

                <p className="head-text">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Culpa unde, quod nihil dolores ex minus?
                </p>
            </section>

            <BuildingCards data={homesData?.data} />
        </>
    )
}