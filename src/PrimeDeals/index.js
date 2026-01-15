
import Cookies from 'js-cookie'

import { Component } from "react";

import ProductsItem from "../ProductsItem";

import { ThreeDots } from "react-loader-spinner";

import './index.css'

class PrimeDeals extends Component {
    state = { primeData: [], apistatus: 'Loading' }
    componentDidMount = () => {
        this.getApiCall()
    }

    getApiCall = async () => {
        this.setState({ apistatus: 'Loading' })
        const jwtToken = Cookies.get('JWT_Token')
        const url = 'https://apis.ccbp.in/prime-deals'
        const options = {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${jwtToken}`
            }
        }

        const response = await fetch(url, options)
        if (response.ok === true) {
            const data = await response.json()
            const updatedData = data.prime_deals.map((product) => ({
                title: product.title,
                brand: product.brand,
                price: product.price,
                id: product.id,
                imageUrl: product.image_url,
                rating: product.rating,
            }))
            this.setState({ primeData: updatedData, apistatus: 'Success' })
        }
        if (response.status === 401) {
            this.setState({ apistatus: 'Failure' })
        }

    }

    SuccessDisplay = () => {
        const { primeData } = this.state
        return (
            <>
                <div className='all-products-cont'>
                    {primeData.map((eachItem) => (
                        <ProductsItem eachItem={eachItem} key={eachItem.id} />
                    ))}
                </div>
            </>
        )
    }

    FailuerDisplay = () => {
        return (
            <>
                <img
                    src="https://assets.ccbp.in/frontend/react-js/exclusive-deals-banner-img.png"
                    alt="Register Prime"
                    className='prime-failure-image'
                />
            </>
        )
    }

    LoadingView = () => {
        return (
            <>
                <div className="loader-style">
                    <ThreeDots
                        visible={true}
                        height="60"
                        width="60"
                        color="#0d6efd"
                        ariaLabel="three-dots-loading"
                    />
                </div>
            </>
        )
    }
    render() {
        const { apistatus } = this.state
        switch (apistatus) {
            case 'Loading': return this.LoadingView()
            case 'Success': return this.SuccessDisplay()
            case 'Failure': return this.FailuerDisplay()
            default: return null
        }
    }
}

export default PrimeDeals
