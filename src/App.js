import { Component } from 'react'

import { BrowserRouter, Switch } from 'react-router-dom'

import './App.css';

import Home from './Home'

import Products from './Products';

import ProtectedRoute from './ProtectedRoute';

import Cart from './Cart';

import PublicRoute from './public-route';

import LoginForm from './Login';

import createContext from './createContext';

import ProductDetails from './ProductDetails';

class App extends Component {

  state = { cartList: [] }

  addCartItem = (product) => {
    this.setState((prevState) => {
      const exists = prevState.cartList.find((each) => (
        each.id === product.id
      ))
      if (!exists) {
        return { cartList: [...prevState.cartList, { ...product, count: 1 }] }
      }
      const updatedList = prevState.cartList.map((each) =>
        each.id === product.id ? { ...each, count: each.count + 1 } : each
      )
      return { cartList: updatedList }
    })
  }

  deleteCartItem = (id) => {

    this.setState(prevState => {
      const updateddeletelist = prevState.cartList.map(each =>
        each.id === id ? { ...each, count: Math.max(1, each.count - 1) } : each
      )
      return { cartList: updateddeletelist }
    })

  }

  deleteItemFromCart = (id) => {
    this.setState(prevState => {
      const updatedCartList = prevState.cartList.filter((each) => each.id !== id)
      this.setState({ cartList: updatedCartList })
    })
  }

  emptyCart = () => {
    this.setState({ cartList: [] })
  }

  render() {
    const { cartList } = this.state
    return (
      <BrowserRouter>
        <createContext.Provider value={{ cartList, addCartItem: this.addCartItem, deleteCartItem: this.deleteCartItem, deleteItemFromCart: this.deleteItemFromCart, emptyCart: this.emptyCart }}>
          <Switch>
            <PublicRoute exact path='/' component={LoginForm} />
            <ProtectedRoute exact path='/Home' component={Home} />
            <ProtectedRoute exact path='/products' component={Products} />
            <ProtectedRoute exact path='/cart' component={Cart} />
            <ProtectedRoute exact path='/products/:id' component={ProductDetails} />
          </Switch>
        </createContext.Provider>
      </BrowserRouter>
    )
  }
}

export default App;
