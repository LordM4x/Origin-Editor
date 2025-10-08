// FormExample.tsx
import { Component, createSignal, JSX } from "solid-js";
import Ajv, { JSONSchemaType, ValidateFunction } from "ajv";
import { JSONObject } from '@classes/Origins/Common';
import { castPower, Power, PowerType } from "@classes/Origins/Power";
import { Origin } from "@classes/Origins/Origin";
import { Advancement } from '@classes/Origins/Advancement';
import { Layer } from '@classes/Origins/Layer';

// Create AJV validator
const ajv = new Ajv();
type Cached = { schema: any; validate: ValidateFunction };
const cache = new Map<string, Promise<Cached>>();

interface GeneratedFormProps {
  file: FileParams
}
const GeneratedForm: Component<GeneratedFormProps> = (props: GeneratedFormProps) => {
  let tForm: JSX.Element;
  let validator: ValidateFunction;
  let tSchema: JSONSchemaType<Origin | Advancement | Layer> | object;

  if (props.file.origin) {
    import("@schemas/Origin.json").then((schemaModule: any ) => {
      tSchema = schemaModule.default as JSONSchemaType<Origin>;
      validator = ajv.compile(tSchema);
    });
  } else if (props.file.power) {
    let tPower = findPowerType(props.file.power);
    const tFilename = tPower.type
      .split("_")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join("");
    import(`@schemas/power/${tFilename}.json`).then((schemaModule: any) => {
      tSchema = schemaModule.default as JSONSchemaType<typeof tPower>;
      validator = ajv.compile(tSchema);
    });
  } else if (props.file.advancement) {
    import("@schemas/Advancement.json").then((schemaModule: any ) => {
      tSchema = schemaModule.default as JSONSchemaType<Advancement>;
      validator = ajv.compile(tSchema);
    });
  } else if (props.file.layer) {
    import("@schemas/Layer.json").then((schemaModule: any ) => {
      tSchema = schemaModule.default as JSONSchemaType<Layer>;
      validator = ajv.compile(tSchema);
    });
  } else {
    return <div>No file provided / Filetype not Supported yet.</div>;
  }


  return (<>
  
  </>);
}

function findPowerType(power: Power){
  let tType = power.type.split(':')[1];
  
  return castPower({ ...power, type: tType } as Power & { type: PowerType });
  
}

export type FileParams = {
    // To detect the fucking fuck fuck file type
    origin?: Origin,
    power?: Power,
    advancement?: Advancement,
    layer?: Layer,
  }

export default GeneratedForm;
