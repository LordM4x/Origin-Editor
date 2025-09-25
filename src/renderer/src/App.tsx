import type { Component } from 'solid-js'
import Versions from './components/Versions'
import icon from "./assets/Origins-Tool-logo.svg"


const App: Component = () => {
  return (
    <>
      <div class="background-overlay">
        <img alt="logo" class="logo" src={icon} />
        <div class="creator">Open a folder or zip-file to open the editor!</div>
        <div class="text">
          Electron App built with <span class="solid">Solid</span>
          &nbsp;and <span class="ts">TypeScript</span>
        </div>
      <p class="tip">Built by Maximilian Riegel</p>
      </div>
      <Versions />
    </>
  )
}

export default App
