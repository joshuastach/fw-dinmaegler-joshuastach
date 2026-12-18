export default function DanishCard() {
    return (
        <>
            <section className="cards">
                <h2 className="heading-context funnybluecolor">
                    <span className="capitalize">vi</span> har fulgt danskerne hjem i snart 4 årtier
                </h2>
                <div className="context-wrapper">
                    <p className="heading-child funnybluecolor">
                        <span className="capitalize">det</span> synes vi siger noget om os!
                    </p>
                    <p className="child-to-heading-child">
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has normal distribution.
                    </p>
                    <p className="child-to-child-to-heading-child">
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has normal distribution.
                    </p>
                    <div className="bolig-wrapper">
                        <div className="solgt-contain">
                            <img src="/house 1.svg" alt="" />
                            <div className="bolig-context">
                                <p>4829</p>
                                <p>boliger solgt</p>
                            </div>
                        </div>
                        <div className="salg-contain">
                            <img src="/Group.svg" alt="" />
                            <div className="bolig-context">
                                <p>158</p>
                                <p>boliger til salg</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}