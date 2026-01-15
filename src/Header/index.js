
import { Component } from "react";

import { withRouter } from 'react-router-dom'

import { Link } from 'react-router-dom'

import Cookies from 'js-cookie'

import createContext from "../createContext";

import './index.css'

class Header extends Component {
    changeCookie = () => {
        Cookies.remove("JWT_Token")
        const { history } = this.props
        history.replace('/')
    }

    render() {
        return (
            <createContext.Consumer>
                {(value) => {
                    const { cartList } = value
                    return (
                        <div className="inner-move-cont">
                            <nav className="nav-cont">
                                <img className="app-logo" src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png" alt='app-logo' />
                                <div className="links-nav-div-cont ">
                                    <Link className={`link-style link-style-without-underline`} to="/Home">
                                        Home
                                    </Link>
                                    <Link className={`link-style link-style-without-underline`} to="/products">
                                        Product
                                    </Link>
                                    <Link className={`link-style link-style-without-underline`} to="/cart">
                                        <div className="cart-span-style">
                                            cart <div>{(cartList.length !== 0) ? (<span className="span-element-style" >{cartList.length}</span>) : null}</div>
                                        </div>
                                    </Link>
                                    <button onClick={this.changeCookie} className="button-style-logout">Log Out</button>
                                </div>
                            </nav>
                        </div>
                    )
                }}
            </createContext.Consumer>
        )
    }
}

export default withRouter(Header)
