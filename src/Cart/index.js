import Header from "../Header";

import createContext from "../createContext";

import EachCartItem from "../EachCartItem";

import { FaTrashCan } from "react-icons/fa6";

import TotalBill from "../TotalBill";

import './index.css'

const Cart = () => {
    return (
        <createContext.Consumer>
            {(value) => {
                const { cartList, emptyCart } = value
                return (
                    <>
                        <Header />
                        {(cartList.length === 0) ? (
                            <div className="cart-is-empty">
                                <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-illustration-svg-download-png-6024626.png" />
                            </div>
                        ) : (
                            <>
                                <div className="main-cont-cart-style">
                                    <div className="cart-mycart-removeall-style">
                                        <h1>MY CART</h1>
                                        <div className="trash-can-remove-style">
                                            <p className="removealltext" onClick={() => emptyCart()} >Remove All</p>
                                            <FaTrashCan />
                                        </div>
                                    </div>
                                    <div className="shadow-style">
                                        {cartList.map((eachItem) => (
                                            <EachCartItem key={eachItem.id} eachItem={eachItem} />
                                        ))}
                                    </div>
                                    <div>
                                        <TotalBill />
                                    </div>
                                </div>
                            </>
                        )}
                    </>
                )
            }}
        </createContext.Consumer>
    )
}
export default Cart
