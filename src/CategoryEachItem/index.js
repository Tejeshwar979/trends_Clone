
import './index.css'

const CategoryEachItem = (props) => {
    const { eachItem, receiveCategory } = props
    const { categoryId, name } = eachItem
    const onSendCategory = () => {
        receiveCategory(categoryId)
    }
    return (
        <>
            <li className='category-list-eachItem-style' onClick={onSendCategory} >
                {name}
            </li>
        </>
    )
}

export default CategoryEachItem
