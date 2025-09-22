import './index.css'

const AppItem = props => {
  const {appDetails} = props
  const {appName, imageUrl, category} = appDetails
  return (
    <li className="app-item-container">
      <img src={imageUrl} alt={appName} className="app-image" />
      <p className="app">{appName}</p>
    </li>
  )
}

export default AppItem
