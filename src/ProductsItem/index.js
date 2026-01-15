import { Link } from 'react-router-dom'
import { RiStarFill } from "react-icons/ri";
import './index.css'

const ProductsItem = (props) => {
    const { eachItem } = props
    const { id, title, brand, price, imageUrl, rating } = eachItem
    return (
        <Link to={`/products/${id}`} className='link-cont-style ' >
            <div className='eachproduct'>
                <img className='product-image' src={imageUrl} alt="image-product" />
                <h1 className='heading' >{title}</h1>
                <p>{brand}</p>
                <div className='rating-price-style'>
                    <p className='price-style'>Rs :{price} /-</p>
                    <div className='rating-star-style'>
                        <p className='rating-style'>{rating}</p>
                        <RiStarFill />
                    </div>
                </div>
            </div>
        </Link >
    )
}

export default ProductsItem

