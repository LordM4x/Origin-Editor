import Trie from "@classes/Trie";
import { Component } from "solid-js";

export interface MultiInputProps {
    values: Array<string>;
    trie: Trie;
    onChange: (newValues: Array<string>) => void;
}

const MultiInput: Component<MultiInputProps> = (props: MultiInputProps) => {
    const fireOnChange = (newValues: Array<string>) => {
        let uniqueValues = Array.from(new Set(newValues));
        props.onChange(uniqueValues);
    }

    const onAddPress = () => {
        fireOnChange([...props.values, ""]);
    }

    return (<div class="multiInput-Container">
        {props.values.map((value, idx) => (
            <input
                class="multiInput-Input"
                type="text"
                value={value}
                onInput={e => {
                    const newValues = [...props.values];
                    newValues[idx] = e.currentTarget.value;
                    fireOnChange(newValues);
                }}
            />
        ))}
        <button class="multiInput-AddButton" type="button" onClick={onAddPress}>
            <svg class="MultiInput-addIcon" width="22" height="22" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 28H24" stroke="#FFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M8 37H24" stroke="#FFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M8 19H40" stroke="#FFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M8 10H40" stroke="#FFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M30 33H40" stroke="#FFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M35 28L35 38" stroke="#FFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </button>
    </div>);
}

export default MultiInput;