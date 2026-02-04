import type { Config } from "./types";

//sample configs objects

export const SAMPLE_OBJECT_CONFIG: Config = {
  kind: "object",
  title: "ABC Parking Lot",
  properties: {
    is_open: {
      kind: "boolean",
      title: "Is Open",
      default: true,
    },
    max_cars: {
      kind: "number",
      title: "Max Cars",
      description: "Max number of cars allowed in the parking lot.",
      default: 10,
      min: 1,
      int: true,
    },
    welcome_message: {
      kind: "string",
      title: "Hello Message",
      default: "Hello!",
      required: false,
    },
  },
};

// Inferred Value Type: string[]
export const SAMPLE_ARRAY_CONFIG: Config = {
  kind: "array",
  title: "Favorite Colors",
  description: "List of your favorite colors.",
  element: {
    kind: "string",
    title: "Color",
    default: "blue",
    required: true,
  },
  min: 1,
  max: 5,
};

// Inferred Value Type: number
export const SAMPLE_NUMBER_CONFIG: Config = {
  kind: "number",
  title: "Volume Level",
  description: "Set the volume level from 0 to 100.",
  default: 50,
  min: 10,
  max: 100,
};