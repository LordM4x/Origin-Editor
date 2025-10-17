import { Origin } from "@classes/Origins/Origin";
import { Component } from "solid-js";
import MultiInput from './multiInput';
import Trie from "@classes/Trie";

export interface OriginFormProps {
  origin: Origin;
}

const OriginForm: Component<OriginFormProps> = (props: OriginFormProps) => {

  if (!props.origin){
    return <div>No origin provided</div>;
  }

  return (
    <form
      class="forms"
      onSubmit={(e) => {
      e.preventDefault();
      // Add your save logic here
      }}
    >
      <label class="forms-label">
      Icon
      <input class="forms-input" name="iconInput" type="text" value={props.origin.icon} />
      </label>
      <label class="forms-label">
      Name
      <input class="forms-input" type="text" value={props.origin.name} />
      </label>
      <label class="forms-label">
      Description
      <textarea class="forms-input forms-textarea" value={props.origin.description} />
      </label>
      <label class="forms-label">
      Powers
      <MultiInput values={props.origin.powers} trie={new Trie()} onChange={(newValues) => {  console.log(newValues)}} />
      </label>
      <label class="forms-label">
      Impact
      <input class="forms-input" type="number" value={props.origin.impact} min="0" max="3" />
      </label>
      <label class="forms-label">
      Unchoosable
      <input class="forms-input-checkbox" type="checkbox" checked={props.origin.unchoosable} />
      </label>
      <label class="forms-label">
      Order
      <input class="forms-input" type="number" value={props.origin.Order ? props.origin.Order : -1} min="-1" max={Number.MAX_SAFE_INTEGER} />
      </label>
      <label class="forms-label">
      Loading Priority
      <input class="forms-input" type="number" value={props.origin.loadingPriority} min="0" max={Number.MAX_SAFE_INTEGER} />
      </label>
      <label class="forms-label">
        Upgrades
        
      <input class="forms-input-submit" type="submit" value="Save" />
    </form>);
}
export default OriginForm;