import { Component } from 'react'

import { BiSearch } from "react-icons/bi";

import { ThreeDots } from "react-loader-spinner";

import CategoryEachItem from '../CategoryEachItem'

import ProductsItem from '../ProductsItem'

import RatingItem from '../RatingItem'

import Cookies from 'js-cookie'

import PrimeDeals from '../PrimeDeals'

import SortedProducts from '../SortingHeader'

import './index.css'

import Header from '../Header'

const sortbyOptions = [
    {
        optionId: 'PRICE_HIGH',
        displayText: 'Price (High-Low)',
    },
    {
        optionId: 'PRICE_LOW',
        displayText: 'Price (Low-High)',
    },
]

const categoryOptions = [
    {
        name: 'Clothing',
        categoryId: '1',
    },
    {
        name: 'Electronics',
        categoryId: '2',
    },
    {
        name: 'Appliances',
        categoryId: '3',
    },
    {
        name: 'Grocery',
        categoryId: '4',
    },
    {
        name: 'Toys',
        categoryId: '5',
    },
]

const ratingsList = [
    {
        ratingId: '4',
        imageUrl:
            'https://assets.ccbp.in/frontend/react-js/rating-four-stars-img.png',
    },
    {
        ratingId: '3',
        imageUrl:
            'https://assets.ccbp.in/frontend/react-js/rating-three-stars-img.png',
    },
    {
        ratingId: '2',
        imageUrl:
            'https://assets.ccbp.in/frontend/react-js/rating-two-stars-img.png',
    },
    {
        ratingId: '1',
        imageUrl:
            'https://assets.ccbp.in/frontend/react-js/rating-one-star-img.png',
    },
]

class Products extends Component {
    state = { productsarray: [], isLoading: true, activeOption: sortbyOptions[0].optionId, search: '', searchKey: '', category: '', rating: '' }

    receiveCategory = (props) => {
        this.setState({ category: props })
    }

    searchInput = (event) => {
        this.setState({ search: event.target.value });
    }

    componentDidMount = () => (
        this.getDataFromApi()
    )

    clearAll = () => {
        this.setState({ search: '', searchKey: '', category: '', rating: '' })
    }

    sendSearch = () => {
        const { search } = this.state
        this.setState({ searchKey: search })
    }

    receiveRating = (props) => {
        this.setState({ rating: props })
    }

    componentDidUpdate = (prevProps, prevState) => {
        if (prevState.searchKey !== this.state.searchKey || prevState.category !== this.state.category || prevState.rating !== this.state.rating) {
            this.getDataFromApi()
        }
    }

    getDataFromApi = async () => {
        const { activeOption, searchKey, category, rating } = this.state
        const jwtToken = Cookies.get("JWT_Token")
        const url = `https://apis.ccbp.in/products?sort_by=${activeOption}&category=${category}&title_search=${searchKey}&&rating=${rating}`
        const options = {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${jwtToken}`
            }
        }
        const response = await fetch(url, options)
        const data = await response.json()
        const updates = data.products.map((eachItem) => (
            {
                title: eachItem.title,
                brand: eachItem.brand,
                price: eachItem.price,
                id: eachItem.id,
                imageUrl: eachItem.image_url,
                rating: eachItem.rating
            }
        ))
        this.setState({ productsarray: updates, isLoading: false })
    }

    updateActiveOptionsId = (activeOption) => {
        this.setState({ activeOption }, this.getDataFromApi)
    }

    productsDisplayItems = () => {
        const { productsarray, activeOption } = this.state
        return (
            <>
                <h1 className='all-products-heading' >Prime Deals</h1>
                <PrimeDeals />
                <SortedProducts sortbyOptions={sortbyOptions} activeOption={activeOption} updateActiveOptionsId={this.updateActiveOptionsId} />
                <div className={`all-products-cont search-products-cont `}>
                    <div>
                        <input onChange={this.searchInput} className='search-bar-style' type="search" placeholder="search" />
                        <BiSearch className='search-icons-style' onClick={this.sendSearch} />
                        <h1 className='category-text-style'>Category</h1>
                        <ul className='Category-cont'>
                            {categoryOptions.map((eachItem) => (
                                <CategoryEachItem eachItem={eachItem} receiveCategory={this.receiveCategory} />
                            ))}
                        </ul>
                        <h1 className='category-text-style'>Rating</h1>
                        <ul>
                            {ratingsList.map((eachItem) => (
                                <RatingItem eachItem={eachItem} receiveRating={this.receiveRating} />
                            ))}
                        </ul>
                    </div>
                    <div className='indi-products-cont'>
                        {productsarray.map((eachItem) => (
                            <ProductsItem eachItem={eachItem} key={eachItem.id} />
                        ))}
                    </div>
                    <div className='display-btn-style-cont'>
                        <button className='clearAll-style' onClick={this.clearAll}>Clear Filters</button>
                    </div>
                </div>
            </>
        )
    }

    render() {
        const { isLoading } = this.state
        return (
            <>
                <Header />
                <div>
                    {isLoading ? (
                        <>
                            <div className="loader-style-cont">
                                <ThreeDots
                                    visible={true}
                                    height="60"
                                    width="60"
                                    color="#0d6efd"
                                    ariaLabel="three-dots-loading"
                                />
                            </div>
                        </>
                    ) : (this.productsDisplayItems())}
                </div>
            </>

        )
    }
}

export default Products
