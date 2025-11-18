import { Origin, Upgrade } from "@classes/Origins/Origin";
import { Component, createSignal } from "solid-js";
import MultiInput from './multiInput';
import Trie from "@classes/Trie";
import UpgradeInput from "./upgradeInput";

export interface OriginFormProps {
  origin: Origin;
	savePress: () => Origin;
}

const OriginForm: Component<OriginFormProps> = (props: OriginFormProps) => {
  const [powers, setPowers] = createSignal<Array<string>>([]);
  const [upgrades, setUpgrades] = createSignal<Array<Upgrade>>([]);
	const [icon, setIcon] = createSignal(props.origin.icon || "");
	const [name, setName] = createSignal(props.origin.name || "");
	const [description, setDescription] = createSignal(props.origin.description || "");
	const [impact, setImpact] = createSignal(props.origin.impact || 0);
	const [unchoosable, setUnchoosable] = createSignal(props.origin.unchoosable || false);
	const [order, setOrder] = createSignal(props.origin.Order ?? -1);
	const [loadingPriority, setLoadingPriority] = createSignal(props.origin.loadingPriority || 0);

  if (props.origin) {
    setPowers(props.origin.powers ? props.origin.powers : []);
    setUpgrades(props.origin.upgrades ? props.origin.upgrades : []);
  } else {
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
      <input class="forms-input" name="iconInput" type="text" value={icon()} onInput={e => setIcon(e.target.value)} />
      </label>
      <label class="forms-label">
      Name
      <input class="forms-input" type="text" value={name()} onInput={e => setName(e.target.value)} />
      </label>
      <label class="forms-label">
      Description
      <textarea class="forms-input forms-textarea" value={description()} onInput={e=> setDescription(e.target.value)} />
      </label>
      <label class="forms-label">
      Powers
      <MultiInput values={powers} trie={new Trie()} setValues={setPowers} />
      </label>
      <label class="forms-label">
      Impact
      <input class="forms-input" type="number" value={impact()} onInput={e => setImpact(e.currentTarget.valueAsNumber)} min="0" max="3" />
      </label>
      <label class="forms-label">
      Unchoosable
      <input class="forms-input-checkbox" type="checkbox" checked={unchoosable()} onChange={e => setUnchoosable(e.currentTarget.checked)} />
      </label>
      <label class="forms-label">
      Order
      <input class="forms-input" type="number" value={order()} onInput={e => setOrder(e.currentTarget.valueAsNumber)} min="-1" max={Number.MAX_SAFE_INTEGER} />
      </label>
      <label class="forms-label">
      Loading Priority
      <input class="forms-input" type="number" value={loadingPriority()} onInput={e => setLoadingPriority(e.currentTarget.valueAsNumber)} min="0" max={Number.MAX_SAFE_INTEGER} />
      </label>
      <label class="forms-label">
        Upgrades
        <UpgradeInput values={upgrades} trie={new Trie()} setValues={setUpgrades} />
      </label>
      <input class="forms-input-submit" type="submit" value="Save" />
    </form>);
}
export default OriginForm;