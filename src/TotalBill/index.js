import createContext from "../createContext"

import './index.css'

const TotalBill = () => {
    return (
        <createContext.Consumer>
            {(value) => {
                const { cartList } = value
                let sum = 0
                for (let i = 0; i < cartList.length; i++) {
                    sum += (cartList[i].count) * (cartList[i].price);
                }
                console.log(sum)
                return (
                    <>
                        <div className="total-bill-cont">
                            <p className="totalbill-style " >{`TotalBill : ${sum} /-`}</p>
                            <button className="order-place-btn" >PlaceOrder</button>
                        </div>
                    </>
                )
            }}
        </createContext.Consumer>
    )
}

export default TotalBill
