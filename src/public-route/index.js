
import { Route, Redirect } from 'react-router-dom'

import Cookies from 'js-cookie'

const PublicRoute = (props) => {
    if (Cookies.get('JWT_Token') !== undefined) {
        return <Redirect to='/Home' />
    }
    return (<Route {...props} />)
}

export default PublicRoute

