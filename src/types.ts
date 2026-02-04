
type BaseConfig = {
    title: string;
    description?:string;
};

type BooleanConfig = BaseConfig & {
    kind: "boolean";
    default: boolean;
};


type NumberConfig = BaseConfig & {
    kind:"number";
    default: number;
    min?: number;
    max?: number;
    int?:boolean;
};

type StringConfig = BaseConfig & {
    kind:"string";
    default:string;
    required: boolean;
}

//union

type PrimitiveConfig = BooleanConfig | NumberConfig | StringConfig;

type ArrayConfig = BaseConfig & {
    kind:"array";
    element:PrimitiveConfig;
    min?:number;
    max?:number;
}

type ObjectConfig = BaseConfig & {
    kind: "object";
    properties: {
        [key: string]: PrimitiveConfig;
    }
}

//union 
type Config = PrimitiveConfig | ArrayConfig | ObjectConfig

//infer primitive so the key kind is the discriminator
type InferPrimitive<C> =
    C extends { kind : "boolean" } ? boolean :
    C extends { kind: "number" } ? number:
    C extends { kind: "string" } ? string: never;


type InferConfigType<C extends Config> = 

    C extends PrimitiveConfig ? InferPrimitive<C> :
    C extends ArrayConfig ? InferPrimitive<C["element"]>[]:
    C extends ObjectConfig ? { [K in keyof C["properties"]] : InferPrimitive<C["properties"][K]> }:
    never;

export type { Config,InferConfigType,  PrimitiveConfig }