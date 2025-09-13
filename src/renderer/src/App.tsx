import type { Component } from 'solid-js'
import Versions from './components/Versions'
import icon from "./assets/Origins-Tool-logo.svg"


const App: Component = () => {

  const onIconClicked = (): void => {
    const fileInput = document.getElementById('fileInput') as HTMLInputElement

    fileInput.click()

    fileInput.onchange = () => {
      if (fileInput.files?.length) {
        const path = fileInput.files[0].webkitRelativePath
        window.electron.ipcRenderer.send('directorySelected', path)
      }
    }
  }

  return (
       <>
      <input type="file" id="fileInput" webkitdirectory style="display: none;" />
      <button onClick={onIconClicked} id="LogoButton">
        <img alt="logo" class="logo" src={icon} />
      </button>
      <div class="creator">Click Icon to Open a folder or create a new one!</div>
      <div class="text">
        Electron App built with <span class="solid">Solid</span>
        &nbsp;and <span class="ts">TypeScript</span>
      </div>
      <p class="tip">Built by Maximilian Riegel</p>
      <Versions />
    </>
  )
}

export default App
