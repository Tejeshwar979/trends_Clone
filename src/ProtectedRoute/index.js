import { Redirect, Route } from 'react-router-dom'

import Cookies from 'js-cookie'

const ProtectedRoute = (props) => {
    const JWT_Token = Cookies.get("JWT_Token")
    if (JWT_Token === undefined) {
        return <Redirect to='/' />
    }
    return <Route {...props} />
}

export default ProtectedRoute
