import { Component, createSignal, onMount } from "solid-js";
import { render } from "solid-js/web";
import DatapackManager from "@classes/Origins/Datapack";


const EditorWindow:Component = () => {
  const [name, setName] = createSignal("");
  const [folder, setFolder] = createSignal("");
  const dpm = new DatapackManager();

  onMount(() => {
   window.electron.ipcRenderer.on("editor-init", (_event, data: {path: string, name: string}) => {
    setFolder(data.path);
    setName(data.name);
    dpm.loadFromFilesystem(folder());
    if(dpm.getPackMcMeta() == undefined) {
      dpm.init({
        pack: {
          description: "sigma sigma",
          pack_format: 15
        }
      })
    }
    console.log(dpm.getPackMcMeta());
    console.log(dpm);
    });

  });



  return (
    <div>
      <h1>Editor: {name()}</h1>
      <p>Folder path: {}</p>
    </div>
  );
}



export default EditorWindow;

render(() => <EditorWindow />, document.getElementById('root') as HTMLElement);