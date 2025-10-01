import DatapackManager from "@classes/datapack/Datapack";
import { Layer } from "@classes/Origins/Layer";
import { Origin } from "@classes/Origins/Origin";
import { Power } from "@classes/Origins/Power";
import { Component, createEffect, JSX } from "solid-js";

export interface ExplorerProps {
    datapackManager: DatapackManager;
}

const Explorer:Component<ExplorerProps> = (props: ExplorerProps) => { 
    createEffect(() => {
        console.log("Explorer updated: \n" + JSON.stringify(props.datapackManager));
    });

    const getFileHTML = (filename: string, indexPath: Array<string>): JSX.Element => {
        return (
            <button class="explorer-file" onClick={() => moveToFile(indexPath)}>
                 <div class="file-icon"></div> {filename} 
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
                            <summary>origin_layers</summary>
                            {tFiles}
                        </details>
                    </div>)
                );
                continue;
            }
            
            for (let dataType in tNamespace) {
                let tFiles: JSX.Element[] = [];
                switch (dataType) {
                    case "origins": {
                        let tOrigins = tNamespace["origins"] as Array<Origin>;
                        for (let origin of tOrigins) {
                            tFiles.push(getFileHTML(origin.name + ".json", ["data", key, "origins", origin.name + ".json"]));
                        }
                        break;
                    }
                    case "powers": {
                        let tPowers = tNamespace["powers"] as Array<Power>;
                        for (let power of tPowers) {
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
                            <summary>{dataType}</summary>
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

    const moveToFile = (filename) => {
        console.log("Moving to file: ", filename);
    }

    return (
        <>
            <h1>Explorer</h1>
            {buildTree(props.datapackManager)}
        </>
    );
}

export default Explorer;