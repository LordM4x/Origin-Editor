import DatapackManager from "@classes/datapack/Datapack";
import { Layer } from "@classes/Origins/Layer";
import { Origin } from "@classes/Origins/Origin";
import { Power } from "@classes/Origins/Power";
import { Component, JSX } from "solid-js";
import fileIcon from '@assets/file-editing-one.svg';
import arrow from '@assets/arrow.svg';
import { Dictionary } from "@classes/Origins/Common";

export interface ExplorerProps {
    datapackManager: DatapackManager;
    onFileClicked: (pathArray) => void;
}

const Explorer:Component<ExplorerProps> = (props: ExplorerProps) => { 

    const getFileHTML = (filename: string, indexPath: Array<string>): JSX.Element => {
        return (
            <button class="explorer-file" onClick={() => moveToFile(indexPath)}>
                 <img class="file-icon" src={fileIcon} alt="file"></img> {filename} 
            </button>
        );
    }

    const buildTree = (data: DatapackManager) => {

        let tElements: JSX.Element[] = [];
        let tDatapack = data.getDatapack();
        let tData = tDatapack["datapack"] ? tDatapack["datapack"]["data"] : {};


        tElements.push(getFileHTML("pack.mcmeta", ["pack.mcmeta"]));
        for (let key in tData) {
            let tNamespace = tData[key];
            let tNamespaceElements: JSX.Element[] = [];

            if (tNamespace["origin_layers"]){
                let tLayers: Array<Layer> = tNamespace["origin_layers"];
                let tFiles: JSX.Element[] = [];
                for (let layer of tLayers) {
                    tFiles.push(getFileHTML(layer.name + ".json", ["data", key, "origin_layers", layer.name + ".json"]));
                }
                tNamespaceElements.push(
                    (<div class="explorer-folder">
                        <details>
                            <summary> <img class="folder-Arrow" src={arrow} />origin_layers</summary>
                            <div class="explorer-folder-contents">
                                {tFiles}
                            </div>
                        </details>
                    </div>)
                );
                continue;
            }
            
            for (let dataType in tNamespace) {
                let tFiles: JSX.Element[] = [];
                switch (dataType) {
                    case "origins": {
                        let tOrigins = tNamespace["origins"] as Dictionary<Origin>;
                        for (let origin of Object.values(tOrigins)) {
                            tFiles.push(getFileHTML(origin.name + ".json", ["data", key, "origins", origin.name + ".json"]));
                        }
                        break;
                    }
                    case "powers": {
                        let tPowers = tNamespace["powers"] as Dictionary<Power>;
                        for (let power of Object.values(tPowers)) {
                            tFiles.push(getFileHTML(power.name + ".json", ["data", key, "powers", power.name + ".json"]));
                        }
                        break;
                    }
                    case "global_powers": {
                        // handle global_powers if needed
                        break;
                    }
                }
                tNamespaceElements.push(
                    (<div class="explorer-folder">
                        <details>
                            <summary><img class="folder-Arrow" src={arrow} /> {dataType}</summary>
                            {tFiles}
                        </details>
                    </div>)
                );
            }
            tNamespaceElements.forEach(e => tElements.push(e));
        }
            return <>
                {tElements}
            </>;
    }

    const moveToFile = (indexPath) => {
        props.onFileClicked(indexPath);
    }

    return (
        <>
            <h1>Explorer</h1>
            {buildTree(props.datapackManager)}
        </>
    );
}

export default Explorer;