import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './authContext.js'

/** Private routes: without a session, go to the login and come back afterwards. */
function RequireAuth({ children }) {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to={`/login?next=${encodeURIComponent(location.pathname + location.search)}`} replace />
  return children
}

export default RequireAuth
