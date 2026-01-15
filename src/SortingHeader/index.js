import { BsFilterRight } from "react-icons/bs";


import './index.css'

const SortedProducts = (props) => {
    const { sortbyOptions, activeOption, updateActiveOptionsId } = props
    const changeActiveOption = (event) => {
        updateActiveOptionsId(event.target.value)
    }
    return (
        <>
            <div className='div-style-all-products'>
                <h1>ALL PRODUCTS</h1>
                <div className="filter-select-style">
                    <BsFilterRight />
                    <select onChange={changeActiveOption} value={activeOption}>
                        {sortbyOptions.map((eachItem) => (
                            <option value={eachItem.optionId} > {eachItem.displayText} </option>
                        ))}
                    </select>
                </div>
            </div>
        </>
    )
}

export default SortedProducts

