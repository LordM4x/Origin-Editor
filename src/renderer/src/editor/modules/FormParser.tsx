import { Advancement } from "@classes/Origins/Advancement";
import { Layer } from "@classes/Origins/Layer";
import { Origin } from "@classes/Origins/Origin";
import { Power } from "@classes/Origins/Power";
import { JSONSchemaType, ValidateFunction } from "ajv";
import { Component } from "solid-js";

interface ParserProps {
  schema: JSONSchemaType<Origin | Advancement | Layer> | object;
  ajvValidate: ValidateFunction;
  data: Origin | Advancement | Layer | Power;
  onSubmit: (data: Origin | Advancement | Layer | Power) => void;
}

const FormParser: Component<ParserProps> = (props: ParserProps) => {

  return (<>
    <form class='genForm' onSubmit={(e) => { e.preventDefault(); props.onSubmit(props.data); }}>
      {BuildForm(props.schema, props.data)}
      <button type="submit">Save</button>
    </form>
  </>)
}

function BuildForm(schema, data) {
  return <>{buildObject(schema.properties, data)}</>
}

function buildObject(object, data) {
  for (const key in object.properties) {
    const property = object.properties[key];
    switch(property.type) {
      case 'const':
        return (<span class='genForm-const'>{property.const}</span>);
      case 'string':
        return (<input class='genForm-Text' type="text" value={data[key]} onChange={(e) => data[key] = e.currentTarget.value} />);
      case 'boolean':
        return (<input class='genForm-Checkbox' type="checkbox" checked={data[key]} onChange={(e) => data[key] = e.currentTarget.checked} />);
      case 'number':
        return (<input class='genForm-Number' type="number" value={data[key]} onChange={(e) => data[key] = parseFloat(e.currentTarget.value)} />);
      case 'object':
        return  (<div class='genForm-Container'>{buildObject(property, data[key])}</div>);
      case 'array': {
        if (property["enum"]) {
          let tEnumValues = property["enum"];
          return (<select class='genForm-Select' value={data[key]} onChange={(e) => data[key] = e.currentTarget.value}>
            {tEnumValues.map((val) => <option value={val}>{val}</option>)}
          </select>);
        } else {
          if (Array.isArray(property.items) && property.items.length > 0) {
            return (
              <div class="genForm-Array">
                {property.items.map((_itemSchema, idx) => (
                  <input
                    class="genForm-Number"
                    type="number"
                    value={data[key]?.[idx] ?? ""}
                    onChange={e => {
                      if (!Array.isArray(data[key])) data[key] = [];
                      data[key][idx] = parseFloat(e.currentTarget.value);
                    }}
                  />
                ))}
              </div>
            );
          } else {
            // fallback for generic arrays
            return (
              <div class="genForm-Array">
                {(data[key] || []).map((item, idx) => (
                  <input
                    class="genForm-Text"
                    type="text"
                    value={item}
                    onChange={e => {
                      data[key][idx] = e.currentTarget.value;
                    }}
                  />
                ))}
              </div>
            );
          }
        }
      }
    }
  }
  return <></>;
}
export default FormParser;