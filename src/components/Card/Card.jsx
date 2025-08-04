import image from "../../assets/HW.jpeg"

export const Card = () => {
    return (
        <div className="card">
            <h4>NATURE</h4>
            <img className="card-img" src={ image } alt="" />
            <button className="button">Button</button>
        </div>
    )
}
