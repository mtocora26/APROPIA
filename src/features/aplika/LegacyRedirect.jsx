import { Navigate, useLocation, useParams } from 'react-router-dom'

/** Sends an old address to its new one, keeping the game id and the query (?vivo=1). */
function LegacyRedirect({ to }) {
  const params = useParams()
  const { search } = useLocation()
  const target = to.replace(/:(\w+)/g, (_, name) => params[name] ?? '')
  return <Navigate to={`${target}${search}`} replace />
}

export default LegacyRedirect
