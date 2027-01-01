import logoPun from './assets/logoPunreliable.svg'
import './App.scss'

function Navbar() {

  return (
    <>
    <nav className="navbar lg:navbar-expand bg-1" data-bs-theme="dark">
      <div className="container">
        <a className="navbar-brand" href="/" target="self">
          <img src={logoPun} className="logo react" alt={'Punreliable logo'} />
        </a>
      </div>
    </nav>
    </>
  )
}

export default Navbar
