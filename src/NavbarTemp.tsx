import logoPun from './assets/logoPunreliable.svg'
import './App.scss'

function NavbarTemp() {

  return (
    <>
    <nav className="navbar lg:navbar-expand bg-1" data-bs-theme="dark">
      <div className="container">
        <a className="navbar-brand" href="/" target="self">
          <img src={logoPun} className="logo react" alt={'Punreliable logo'} />
        </a>
        <button className="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" aria-hidden="true"></span>
        </button>
        <dialog className="drawer drawer-end" id="navbarSupportedContent" aria-labelledby="navbarSupportedContentLabel">
          <div className="drawer-header">
            <h5 className="drawer-title" id="navbarSupportedContentLabel">Menu</h5>
            <button type="button" className="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
          </div>
          <div className="drawer-body">
            <ul className="navbar-nav me-auto mb-2 lg:mb-0">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Link</a>
              </li>
              <li className="nav-item">
                <button className="nav-link" type="button" data-bs-toggle="menu" aria-expanded="false">
                  Menu
                </button>
                <div className="menu">
                  <a className="menu-item" href="#">Action</a>
                  <a className="menu-item" href="#">Another action</a>
                  <hr className="menu-divider" />
                  <a className="menu-item" href="#">Something else here</a>
                </div>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled" aria-disabled="true">Disabled</a>
              </li>
            </ul>
          </div>
        </dialog>
      </div>
    </nav>
    </>
  )
}

export default NavbarTemp
