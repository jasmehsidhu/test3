import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Logo from './assets/logo.png'
import mimg from './assets/mimg.png'
import i1 from './assets/i1.png'
import i2 from './assets/i2.png'
import i3 from './assets/i3.png'

function App() {


  return (
    <>
    <section id='navbar'>
      <img id='logo' src={Logo}></img>
      <button id='demo'>Book a Demo</button>
    </section>
    <section id='main'>
      <h1 id='bold'>
        Learn Today,<br></br> Lead Tomorrow
      </h1>
      <p id='subhead'>Personalized tutoring from grade 1 to 12 to halp every student <br></br>unlock their potential</p>
      <div id='subs'>
        <div id='n'>
          <img src={i1}></img>
          <h4 id='side'>Expert Tutor</h4>
        </div>
         <div id='n'>
          <img src={i2}></img>
          <h4 id='side'>Customized learning</h4>
        </div>
         <div id='n'>
          <img src={i3}></img>
          <h4 id='side'>Guaranteed results</h4>
        </div>
      </div>
      <button id='book'>Book a Demo Class➜</button>
    </section>
    </>
  )
}

export default App
