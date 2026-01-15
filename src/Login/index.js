import { Component } from 'react'

import Cookies from 'js-cookie'

import "./index.css"

class LoginForm extends Component {
    state = { username: '', password: '' }

    changeName = (event) => {
        this.setState({ username: event.target.value })
    }

    changePassword = (event) => {
        this.setState({ password: event.target.value })
    }

    onSuccess = (JWT_token) => {
        const { history } = this.props
        Cookies.set("JWT_Token", JWT_token, { expires: 30 })
        history.replace('/Home')
    }

    submitCheck = async (event) => {
        event.preventDefault()
        const { username, password } = this.state
        const userdetails = { username, password }
        const options = {
            method: "POST",
            body: JSON.stringify(userdetails)
        }
        const url = "https://apis.ccbp.in/login"
        const response = await fetch(url, options)
        const { jwt_token } = await response.json()
        if (response.ok === true) {
            this.onSuccess(jwt_token)
        }
    }

    render() {
        return (
            <div className='div-cont'>
                <form onSubmit={this.submitCheck}>
                    <img className="image-logo" src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png" alt="logo-png" />
                    <div className='div-cont-input-label'>
                        <p>NAME</p>
                        <input onChange={this.changeName} placeholder='NAME' className='input-style' type="text" />
                    </div>
                    <div className='div-cont-input-label'>
                        <p>PASSWORD</p>
                        <input onChange={this.changePassword} placeholder='PASSWORD' className='input-style' type="password" />
                    </div>
                    <button className='button-style ' type="submit">Submit</button>
                </form>
            </div>
        )
    }
}

export default LoginForm
