import { useState } from 'react'
import reactLogo from './assets/react.svg'
import logoMarvel from './assets/logoMarvel.svg'
import viteLogo from '/vite.svg'
import './App.scss'
import dice from './models/dice'
import Footer from './Footer'

function App() {
  const [firstDie, rollFirstDie] = useState(dice.roll())

  return (
    <>
      <header className="container my-5">
        <h1>dMarvel Roller</h1>
        <div className="lg:offset-2 lg:col-8 px-0">
          <p className="fs-lg">Roll the die to see your result!</p>
          <p>Roll result</p>
          <hr className="lg:offset-2 lg:col-8 my-4" />
        </div>
        <div className="dice-container mb-4" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <output className="dice-result" aria-live="polite">{firstDie}</output>
        </div>
        <button className="btn-solid theme-primary" type="button" onClick={() => rollFirstDie(dice.roll())}>
          Roll the die
        </button>
      </header>
      <div className="row">
        <div className="card sm:col-4">
          <a href="https://vitejs.dev" target="_blank">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
        </div>
        <div className="card sm:col-4">
          <a href="https://react.dev" target="_blank">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>
        <div className="card sm:col-4">
          <a href="https://marvel.com" target="_blank">
            <img src={logoMarvel} className="logo react" alt="Marvel logo" />
          </a>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default App
