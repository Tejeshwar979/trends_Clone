import { RiStarFill } from "react-icons/ri";
import './index.css'

const SimilarProducts = (props) => {
    const { eachItem } = props
    const { brand, image_url, price, rating, title } = eachItem

    return (
        <>
            <div className='similar-cont'>
                <img className='similar-image' src={image_url} alt="image" />
                <p className="title-brand-style ">{title}</p>
                <p>{brand}</p>
                <div className='rating-price-style'>
                    <p className="title-brand-style ">Rs :{price} /-</p>
                    <div className='rating-star-style'>
                        <p className='rating-style'>{rating}</p>
                        <RiStarFill />
                    </div>
                </div>
            </div>
        </>
    )
}

export default SimilarProducts
