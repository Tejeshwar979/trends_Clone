import { Component } from 'react'

import { FaCircleXmark } from "react-icons/fa6";

import createContext from '../createContext'

import './index.css'

class EachCartItem extends Component {

    render() {
        return (
            <createContext.Consumer>
                {(value) => {
                    const { addCartItem, deleteCartItem, deleteItemFromCart } = value
                    const { eachItem } = this.props
                    const { id, image_url, brand, price, title, count } = eachItem
                    const imageUrl = image_url
                    return (
                        <>
                            <div className='main-cont-cart'>
                                <div className='image-title-brand-cont'>
                                    <img className='cart-image' src={imageUrl} alt={brand} />
                                    <div className='title-brand-cont '>
                                        <h1 className='cart-title'>{title}</h1>
                                        <p className='cart-brand'>{brand}</p>
                                    </div>
                                </div>
                                <div className='btns-cont'>
                                    <button onClick={() => addCartItem(eachItem)} >+</button>
                                    <button>
                                        {count}
                                    </button>
                                    <button onClick={() => deleteCartItem(id)} >-</button>
                                </div>
                                <div>
                                    <p className='price'>{`Rs ${count * price} /-`}</p>
                                </div>
                                <p onClick={() => deleteItemFromCart(id)} ><FaCircleXmark /></p>
                            </div>
                        </>
                    )
                }}
            </createContext.Consumer>
        )
    }
}

export default EachCartItem
