import { Component } from "react";

import Cookies from 'js-cookie'

import { ThreeDots } from "react-loader-spinner";

import SimilarProducts from "../SimilarProducts";

import Header from "../Header";

import createContext from "../createContext";

import './index.css'

class ProductDetails extends Component {

    state = { indiProducts: {}, isLoading: true, count: 0, similarProducts: [] }

    componentDidMount = () => {
        this.getIndiProducts()
    }

    getIndiProducts = async () => {

        const { match } = this.props
        const { params } = match
        const { id } = params
        const Jwt_token = Cookies.get("JWT_Token")
        const url = `https://apis.ccbp.in/products/${id}`
        const options = {
            method: "GET",
            headers: {
                Authorization: `Bearer ${Jwt_token}`
            }
        }
        const response = await fetch(url, options);
        const data = await response.json()
        this.setState({ indiProducts: data, isLoading: false, similarProducts: data.similar_products })
    }

    LoaderSpinner = () => (
        <div className="loader-style-cont">
            <ThreeDots
                visible={true}
                height="60"
                width="60"
                color="#0d6efd"
                ariaLabel="three-dots-loading"
            />
        </div>
    )

    PrintProduct = () => {
        const { indiProducts, similarProducts } = this.state

        const { availability, brand, description, image_url, price, rating, title } = indiProducts
        console.log(typeof (indiProducts))
        return (
            <createContext.Consumer>{(value) => {
                const { addCartItem } = value
                const addtocontextcart = () => {
                    addCartItem({ ...this.state.indiProducts, count: this.state.count + 1 })
                }
                return (
                    <>
                        <Header />
                        <div className="main-similar-cont">
                            <div className="div-cont-style ">
                                <img className="Product-image-style" src={image_url} alt="product-image" />
                                <div className="content-style">
                                    <h1 className="main-title" >{title}</h1>
                                    <p className="price-style">Rs {price}/-</p>
                                    <div className="rating-star-style ">
                                        <p>{rating}</p>
                                        <img className="star-style" src="https://assets.ccbp.in/frontend/react-js/star-img.png" alt="star" />
                                    </div>
                                    <p>{description}</p>
                                    <p className="brand-style">brand : {brand}</p>
                                    <p className="brand-style">availability : {availability}</p>
                                    <button onClick={addtocontextcart} className="add-to-cart">Add To Cart</button>
                                </div>
                            </div>
                            <h1>Similar Products</h1>
                            <div className="similar-products-cont">
                                {similarProducts.map((eachItem) => (<SimilarProducts eachItem={eachItem} />))}
                            </div>
                        </div>
                    </>
                )
            }}
            </createContext.Consumer>
        )
    }

    render() {
        const { isLoading } = this.state
        return (
            <>
                {isLoading ? (this.LoaderSpinner()) : (this.PrintProduct())}
            </>
        )
    }
}

export default ProductDetails 
