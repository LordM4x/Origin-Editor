// FormExample.tsx
import { Component, JSX } from "solid-js";
import Ajv, { JSONSchemaType, ValidateFunction } from "ajv";
import { castPower, Power, PowerType } from "@classes/Origins/Power";
import { Origin } from "@classes/Origins/Origin";
import { Advancement } from '@classes/Origins/Advancement';
import { Layer } from '@classes/Origins/Layer';
import FormParser from "./FormParser";

// Create AJV validator
const ajv = new Ajv();

interface GeneratedFormProps {
  file: FileParams
}
const GeneratedForm: Component<GeneratedFormProps> = (props: GeneratedFormProps) => {
  let tForm: JSX.Element;
  let validator: ValidateFunction | undefined = undefined;
  let tSchema: JSONSchemaType<Origin | Advancement | Layer> | object = {};

  if (props.file.type === "origin") {
    import("@schemas/Origin.json").then((schemaModule: any ) => {
      tSchema = schemaModule.default as JSONSchemaType<Origin>;
      validator = ajv.compile(tSchema);
    });
  } else if (props.file.type === "power") {
    let tPower = findPowerType(props.file.content as Power);
    const tFilename = tPower.type
      .split("_")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join("");
    import(`@schemas/power/${tFilename}.json`).then((schemaModule: any) => {
      tSchema = schemaModule.default as JSONSchemaType<typeof tPower>;
      validator = ajv.compile(tSchema);
    });
  } else if (props.file.type === "advancement") {
    import("@schemas/Advancement.json").then((schemaModule: any ) => {
      tSchema = schemaModule.default as JSONSchemaType<Advancement>;
      validator = ajv.compile(tSchema);
    });
  } else if (props.file.type === "layer") {
    tForm?.toString();
    import("@schemas/Layer.json").then((schemaModule: any ) => {
      tSchema = schemaModule.default as JSONSchemaType<Layer>;
      validator = ajv.compile(tSchema);
    });
  } else {
    return <div>No file provided / Filetype not Supported yet.</div>;
  }


  const formData = props.file.content;

  return (
    <>
      {validator && formData && (
        <FormParser
          schema={tSchema}
          ajvValidate={validator}
          data={formData}
          onSubmit={(data) => {
            console.log("Form submitted:", data);
          }}
        />
      )}
    </>
  );
}

function findPowerType(power: Power){
  let tType = power.type.split(':')[1];
  
  return castPower({ ...power, type: tType } as Power & { type: PowerType });
  
}

export type FileParams = {
    // To detect the fucking fuck fuck file type
    type: "origin" | "power" | "advancement" | "layer",
    name: string,
    content: Origin | Power | Advancement | Layer | undefined
  }

export default GeneratedForm;
