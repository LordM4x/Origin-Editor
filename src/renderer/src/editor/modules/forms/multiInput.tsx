import Trie from "@classes/Trie";
import { Component, For } from "solid-js";

export interface MultiInputProps {
	values: () => Array<string>;
	setValues: (newValues: Array<string>) => void;
	trie: Trie;

}

const MultiInput: Component<MultiInputProps> = (props: MultiInputProps) => {

	return (<div class="multiInput-Container">
		<For each={props.values()} fallback={<div>No items added yet</div>}>
			{(value, idx) => (
				<div class="multiInput-Item" >
					<input
						class="multiInput-Input"
						type="text"
						value={value}
						onChange={e => {
							e.stopPropagation();
							props.setValues(props.values().map((item, i) =>
								i === idx() ? e.currentTarget.value : item
							));
						}}
					/>
					<button
						class="multiInput-RemoveButton"
						type="button"
						onClick={(e) => {
							e.preventDefault();
							e.stopPropagation();
							let tNewValues = [...props.values()];
							if (tNewValues.length <= 1) {
								props.setValues([]);
							} else {
								tNewValues.splice(idx(), 1);
								props.setValues(tNewValues);
							}
						}}
					>
						<svg width="22" height="22" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18.4237 10.5379C18.794 10.1922 19.2817 10 19.7883 10H42C43.1046 10 44 10.8954 44 12V36C44 37.1046 43.1046 38 42 38H19.7883C19.2817 38 18.794 37.8078 18.4237 37.4621L4 24L18.4237 10.5379Z" fill="none" stroke="#FFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M36 19L26 29" stroke="#FFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M26 19L36 29" stroke="#FFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /></svg>
					</button>
				</div>
			)}
		</For>

		<button class="multiInput-AddButton" type="button" onClick={(e) => {
			if (e.target.closest(".multiInput-AddButton") || e.target.closest(".MultiInput-addIcon")) {
				props.setValues([...props.values(), ""]);
			}
		}}>
			<svg class="MultiInput-addIcon" width="22" height="22" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 28H24" stroke="#FFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M8 37H24" stroke="#FFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M8 19H40" stroke="#FFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M8 10H40" stroke="#FFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M30 33H40" stroke="#FFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M35 28L35 38" stroke="#FFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /></svg>
		</button>
	</div>);
}

export default MultiInput;