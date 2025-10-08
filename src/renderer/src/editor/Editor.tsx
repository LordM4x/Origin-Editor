import { Component, onMount, createSignal } from "solid-js";
import { render } from "solid-js/web";
import DatapackManager, { DatapackData } from "@classes/datapack/Datapack";
import { IpcRendererEvent } from 'electron';
import "../assets/css/editor.css"
import Docs from "./modules/Docs";
import Explorer from "./modules/Explorer";
import { PassengerCondition } from '../../../classes/Origins/Condition';
import { JSONObject } from "@classes/Origins/Common";
import GeneratedForm, { FileParams } from "./modules/GeneratedForm";
import { Origin } from "@classes/Origins/Origin";
import { Layer } from "@classes/Origins/Layer";
import { Power } from "@classes/Origins/Power";
import { Advancement } from "@classes/Origins/Advancement";


const EditorWindowComponent:Component = () => {
  const receive = window.electron.ipcRenderer.on
  const [dpm, setDpm] = createSignal<DatapackManager>(new DatapackManager());
  const [currentFilePath, setCurrentFilePath] = createSignal<Array<string>>([]);
  const [fileParams, setFileParams] = createSignal<FileParams>({});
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

    } else {
      let tFileContent: JSONObject = tDatapack["data"];
      for (const element of currentFilePath()) {
        let segment = element;
        if (tFileContent && segment in tFileContent) {
          tFileContent = tFileContent[segment];
        } else {
          tFileContent = {};
          break;
        }
    }
    let tGenFormParams: FileParams = {}; 
    if (currentFilePath().includes("origins") && !currentFilePath().includes("origin_layers")){
      tGenFormParams.origin = tFileContent as Origin;
    } else if(currentFilePath().includes("origin_layers")){
      tGenFormParams.layer = tFileContent as Layer;
    } else if (currentFilePath().includes("powers")){
     tGenFormParams.power = tFileContent as Power;
    } else if (currentFilePath().includes("advancements")){
      tGenFormParams.advancement = tFileContent as Advancement;
    }
    setFileParams(tGenFormParams);
  }
  setFileParams({});
}

    

  return (
    <div class="editor-super-container">
      <div class="editor-explorer-container"> <Explorer datapackManager={dpm()} onFileClicked={handleFileClick} /></div>
      <div class="editor-editor-container"> <GeneratedForm file={fileParams()} /></div>
      <div class="editor-docs-container">
        <Docs />
      </div>
    </div>
  );
}



export default EditorWindowComponent;

render(() => <EditorWindowComponent />, document.getElementById('root') as HTMLElement);