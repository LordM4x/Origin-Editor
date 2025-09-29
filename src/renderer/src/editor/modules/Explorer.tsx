import DatapackManager from "@classes/datapack/Datapack";
import { Component, JSX } from "solid-js";

export interface ExplorerProps {
    datapackManager: DatapackManager;
}

const Explorer:Component<ExplorerProps> = (props: ExplorerProps) => {
    const buildTree = () => {
        return (
        <>
            <h1>Explorer</h1>
            <button class="explorer-file explorer-file-mcmeta" onClick={() => moveToFile("pack.mcmeta")}>
                <div class="file-icon"></div> pack.mcmeta
            </button>
            {buildListRecursive(props.datapackManager)}
        </>);
    }

    const buildListRecursive = (fileObj):JSX.Element =>{;
        let tReturn;
        for (const key in fileObj) {
            if (!Object.hasOwn(fileObj, key)) continue;
            const element = fileObj[key];
            tReturn = <>
            <li>{key}</li>
            {Object.keys(element).length > 0 && (
              <ul>{buildListRecursive(element)}</ul>
            )}
            </>
        }

        return tReturn;
    }

    const moveToFile = (filename) => {
        console.log("Moving to file: ", filename);
    }

    return (
        <>
            {buildTree()}
        </>
    );
}

export default Explorer;