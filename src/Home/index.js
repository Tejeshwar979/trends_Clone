
import { Component } from "react";

import Header from "../Header";

import './index.css'

class Home extends Component {
    render() {
        return (
            <>
                <div className="home-main-cont">
                    <Header />
                    <div className="home-shop-now">
                        <div className="Main-home-content-container ">
                            <h1>Clothes that get you noticed</h1>
                            <p>Fashion is part of the daily air and it does not quite help that it changes all the time. Clothes have always been a marker of the era and we are in a revolution. Your fashion makes you been seen and heard that way you are. So, celebrate the seasons new and exciting fashion in your own way.</p>
                            <button className="shopNowButton">Shop Now</button>
                        </div>
                        <div>
                            <img className="clothes-get-you-notices-logo" src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-img.png" alt="clothes-get-you-notices-logo" />
                        </div>
                    </div>
                </div>
            </>
        )
    }
}

export default Home
