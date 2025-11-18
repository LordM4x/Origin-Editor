import { AnyPower, PowerType } from "@classes/Origins/Power";
import { Component, createSignal } from "solid-js";

interface PowerFormProps {
    power: AnyPower;
}

const PowerForm: Component<PowerFormProps> = (props: PowerFormProps) => {
    const powerTypes = Object.values(PowerType);

    const [selectedPowerType, setSelectedPowerType] = createSignal<string>(props.power.type);
    return <div>{selectedPowerType()} {setSelectedPowerType("nigga") } - {powerTypes}</div>;
}

export default PowerForm;