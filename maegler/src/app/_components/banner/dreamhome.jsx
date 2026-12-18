import Search from "../search/search"
import "./dreamhome.css"

export default function DreamHome() {
    return (
        <>
            <div className="margin-noget">
                <div className="img-wrapper">
                    <img src="/dreamHome.png" alt="drømme bolig" className="img" />
                    <div className="blackend-img"></div>
                </div>
                <Search />
            </div>
        </>
    )
}