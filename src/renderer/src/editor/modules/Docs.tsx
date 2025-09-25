import { Component, createSignal } from "solid-js";

const Docs: Component = () => {
    let iframeRef: HTMLIFrameElement | undefined;
    const [iframeUrl, setIframeUrl] = createSignal("https://origins.readthedocs.io/en/latest/");

    const setIframetoDocs = () => {
        setIframeUrl("https://origins.readthedocs.io/en/latest/");
        if (iframeRef) iframeRef.src = iframeUrl();
    }


    return (
        <div class="Documentation-Iframe-Container">
            <iframe
                id="docs-iframe"
                class="Documentation-Iframe"
                src={iframeUrl()}
                ref={iframeRef}
                title="Documentation"
                sandbox="allow-same-origin allow-scripts"
                referrerPolicy="no-referrer"
            ></iframe>
            <button class="editor-docs-backtodocs-button" onclick={() => setIframetoDocs()}>Back to the Documentation</button>
        </div>
    );
}

export default Docs;