
import type { Config, InferConfigType } from "./types";

type SettingFormProps<C extends Config> = {
  config: C;
  value: InferConfigType<C> | undefined;
  onChange: (newValue: InferConfigType<C>) => void;
};


export function SettingForm<C extends Config>({ config, value, onChange }: SettingFormProps<C>) {
  // my conditional check for primitive type in our config
  //if config is a boolean
  if (config.kind === "boolean") {
    const v = (value ?? config.default) as boolean;

    return (
      <div className="mb-3">

        <label className="items-center">
          <input
            type="checkbox"
            checked={v}
            onChange={(e) => onChange(e.target.checked as InferConfigType<C>)}
          />
          <span className="font-medium">{config.title}</span>
        </label>

        {config.description && <p className="text-sm text-gray-500">{config.description}</p>}
      </div>
    );
  }

  //if config is a number

  if (config.kind === "number") {
    const v = (value ?? config.default) as number;

    return (
      <div className="mb-3">
        <label className="font-medium">{config.title}</label>
        {config.description && <p className="text-sm text-gray-500">{config.description}</p>}
        <input
          className="mt-1 w-full border border-gray-600 p-3"
          type="number"

          value={Number.isFinite(v) ? v : 0}

          min={config.min}

          max={config.max}

          step={config.int ? 1 : "any"}

          onChange={(e) => onChange(Number(e.target.value) as InferConfigType<C>)}
        />
      </div>
    );
  }

  //if config is a string
  if (config.kind === "string") {
    const v = (value ?? config.default) as string;

    return (
      <div className="mb-3">
        <label className="font-medium">{config.title}</label>
        {config.description && <p className="text-sm text-gray-500">{config.description}</p>}
        <input
          className="mt-1 w-full rounded border px-2 py-1"
          type="text"
          value={v}
          onChange={(e) => onChange(e.target.value as InferConfigType<C>)}
        />
      </div>
    );
  }

  // if config is an object

  if (config.kind === "object") {
    // value should be an object, but it may be undefined at first
    const objValue = (value ?? {}) as Record<string, boolean | number | string>;

    return (
      <div className="mb-4 rounded border p-3">

        <h2 className="mb-2 font-semibold">{config.title}</h2>

        {config.description && <p className="mb-2 text-sm text-gray-500">{config.description}</p>}

        {Object.entries(config.properties).map(([key, propConfig]) => (

          <div key={key} className="mb-2">

            <SettingForm

              config={propConfig as any}

              value={objValue[key] as any}

              onChange={(newFieldValue) => {
                // immutable object update: copy old, overwrite one key
                const nextObj = { ...objValue, [key]: newFieldValue };

                onChange(nextObj as InferConfigType<C>);
              }}
            />
          </div>
        ))}
      </div>
    );
  }

 
  return null;
}
