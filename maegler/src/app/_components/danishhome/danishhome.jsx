import FamilyCards from "../familycards/familycards"
import DanishCard from "./danish-card"
import "./danishhome.css"
export default function DanishHome() {
    return (
        <>
            <div className="family-home-container">
                <div className="family-card-wrapper ">
                    <img src="/family-photo.png" alt="family-photo 38+ års mægler-erfaring" className="flex family-img" />
                    <DanishCard />
                </div>
                <div className="family-benefits-wrapper">
                    <FamilyCards />
                </div>
            </div>
        </>
    )
}