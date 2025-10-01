import { Component, onMount } from "solid-js";
import { render } from "solid-js/web";
import DatapackManager, { DatapackData } from "@classes/datapack/Datapack";
import { IpcRendererEvent } from 'electron';
import "../assets/css/editor.css"
import Docs from "./modules/Docs";
import Explorer from "./modules/Explorer";
import { createSignal } from "solid-js";


const EditorWindowComponent:Component = () => {
  const receive = window.electron.ipcRenderer.on
  const [dpm, setDpm] = createSignal<DatapackManager>(new DatapackManager());
  onMount(() => {
    receive("load-datapack", (_event:IpcRendererEvent, datapack: DatapackData) => {
      let tDatapackManager = new DatapackManager();
      tDatapackManager.setData(datapack);
      setDpm(tDatapackManager);
      console.log("Editor: \n" + JSON.stringify(datapack));
    });
  });

  return (
    <div class="editor-super-container">
      <div class="editor-explorer-container"> <Explorer datapackManager={dpm()} /></div>
      <div class="editor-editor-container"></div>
      <div class="editor-docs-container">
        <Docs />
      </div>
    </div>
  );
}



export default EditorWindowComponent;

render(() => <EditorWindowComponent />, document.getElementById('root') as HTMLElement);