import { Component, createSignal, onMount } from "solid-js";
import { render } from "solid-js/web";




const EditorWindow:Component = () => {
  const [name, setName] = createSignal("");
  const [folder, setFolder] = createSignal("");

  onMount(() => {
   window.electron.ipcRenderer.on("editor-init", (_event, data: {path: string, name: string}) => {
    setFolder(data.path);
    setName(data.name);
    });
  });



  return (
    <div>
      <h1>Editor: {name()}</h1>
      <p>Folder path: {folder()}</p>
    </div>
  );
}



export default EditorWindow;

render(() => <EditorWindow />, document.getElementById('root') as HTMLElement);