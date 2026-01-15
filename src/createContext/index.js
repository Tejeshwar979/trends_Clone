
import React from 'react'

const createContext = React.createContext({
    cartList: [],
    addCartItem: () => { },
    deleteCartItem: () => { },
    deleteItemFromCart: () => { },
    emptyCart: () => { }
})


export default createContext

