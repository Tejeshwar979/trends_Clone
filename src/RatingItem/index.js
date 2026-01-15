import './index.css'

const RatingItem = (props) => {
    const { eachItem, receiveRating } = props
    const { ratingId, imageUrl } = eachItem
    const sendRating = () => {
        receiveRating(ratingId)
    }
    return (
        <>
            <li className={`rating-list-item rating-up-style`}>
                <img className='rating-image ' src={imageUrl} alt={ratingId} />
                <p onClick={sendRating}>& up</p>
            </li>
        </>
    )
}

export default RatingItem
