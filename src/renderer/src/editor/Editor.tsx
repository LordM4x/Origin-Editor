import { Component, createSignal, onMount } from "solid-js";
import { render } from "solid-js/web";
import DatapackManager from "@classes/Origins/Datapack";
import { IpcRendererEvent } from 'electron';


const EditorWindowComponent:Component = () => {
  const [name] = createSignal("");
  const receive = window.electron.ipcRenderer.on
  const dpm = new DatapackManager();

  onMount(() => {
   receive("load-datapack", (_event:IpcRendererEvent, datapack) => {
     dpm.setData(datapack);
     console.log("Datapack loaded in editor:", datapack);
   });

  });



  return (
    <div>
      <h1>Editor: {name()}</h1>
      <p>Folder path: {}</p>
    </div>
  );
}



export default EditorWindowComponent;

render(() => <EditorWindowComponent />, document.getElementById('root') as HTMLElement);