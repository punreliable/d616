import logoPun from './assets/logoPunreliable.svg'
import './App.scss'

const Punreliable = {
  url: 'https://www.buymeacoffee.com/punreliable',
  logo: logoPun,
  name: 'Punreliable'
}

function Footer() {

  return (
    <footer className="container my-5">
        <p className="read-the-docs">
            {Punreliable.name} is not offiliated with Marvel Comics in any way. <br />We are a not for profit organization, but, <a href={Punreliable.url} target="_blank">click here</a> if you'd like to fuel us by buying us a coffee!
        </p>
    </footer>
  )
}

export default Footer
