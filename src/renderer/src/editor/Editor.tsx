import { Component, onMount, createSignal } from "solid-js";
import { render } from "solid-js/web";
import DatapackManager, { DatapackData } from "@classes/datapack/Datapack";
import { IpcRendererEvent } from 'electron';
import "../assets/css/editor.css"
import Docs from "./modules/Docs";
import Explorer from "./modules/Explorer";
import { FileParams } from "./modules/GeneratedForm";
import { Origin } from "@classes/Origins/Origin";
import { Layer } from "@classes/Origins/Layer";
import { Power } from "@classes/Origins/Power";
import { Advancement } from "@classes/Origins/Advancement";
import OriginForm from "./modules/forms/OriginForm";


const EditorWindowComponent:Component = () => {
  const receive = window.electron.ipcRenderer.on
  const [dpm, setDpm] = createSignal<DatapackManager>(new DatapackManager());
  const [currentFilePath, setCurrentFilePath] = createSignal<Array<string>>([]);
  const [fileParams, setFileParams] = createSignal<FileParams>({type: "origin", name: "", content: undefined});
  onMount(() => {
    receive("load-datapack", (_event:IpcRendererEvent, datapack: DatapackData) => {
      let tDatapackManager = new DatapackManager();
      tDatapackManager.setData(datapack);
      setDpm(tDatapackManager);
      console.log("Editor: \n" + JSON.stringify(datapack));
      
    });
  });

  const handleFileClick = (pathArray) => {
    if (currentFilePath().join("/") !== pathArray.join("/")) {
      setCurrentFilePath(pathArray);
      openNewFile();
    }
  }

  const openNewFile = () => {
    let tDatapack = dpm().getDatapack();
    let tFileContent = {};
    if (currentFilePath()[0] === "pack.mcmeta") {
      tFileContent = tDatapack["pack.mcmeta"];
      tFileContent["pack_format"] = parseInt(tFileContent["pack_format"]);

    } else {
      tFileContent = tDatapack["datapack"]["data"];
      for (let i = 1; i < currentFilePath().length; i++) {
        if (tFileContent && typeof tFileContent === "object") {
          tFileContent = tFileContent[currentFilePath()[i].toLowerCase()];
        }
      }
    }
    if (currentFilePath().includes("origins") && !currentFilePath().includes("origin_layers")){
      setFileParams({ type: "origin", name: currentFilePath()[currentFilePath().length -1], content: tFileContent as Origin });
    } else if(currentFilePath().includes("origin_layers")){
      setFileParams({ type: "layer", name: currentFilePath()[currentFilePath().length -1], content: tFileContent as Layer });
    } else if (currentFilePath().includes("powers")){
     setFileParams({ type: "power", name: currentFilePath()[currentFilePath().length -1], content: tFileContent as Power });
    } else if (currentFilePath().includes("advancements")){
      setFileParams({ type: "advancement", name: currentFilePath()[currentFilePath().length -1], content: tFileContent as Advancement });
    }

    console.log("file data:", fileParams());
  }

    

  return (
    <div class="editor-super-container">
      <div class="editor-explorer-container"> <Explorer datapackManager={dpm()} onFileClicked={handleFileClick} /></div>
      <div class="editor-editor-container">{fileParams().content && <OriginForm origin={fileParams().content as Origin} />}</div>
      <div class="editor-docs-container">
        <Docs />
      </div>
    </div>
  );
}



export default EditorWindowComponent;

render(() => <EditorWindowComponent />, document.getElementById('root') as HTMLElement);