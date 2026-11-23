import { Schema } from "firebase/ai";

/** Structured-output schema. The `id` enum stops the model inventing signs. */
export function buildNslSchema(ids: string[]) {
  return Schema.object({
    properties: {
      items: Schema.array({
        items: Schema.object({
          properties: {
            type: Schema.enumString({ enum: ["sign", "fingerspell", "marker"] }),
            id: Schema.enumString({ enum: ids }),
            direction: Schema.enumString({ enum: ["to_self", "to_other"] }),
            text: Schema.string(),
            kind: Schema.enumString({ enum: ["question"] }),
          },
          optionalProperties: ["id", "direction", "text", "kind"],
        }),
      }),
      unmapped: Schema.array({ items: Schema.string() }),
    },
  });
}

/** Plain JSON Schema for the on-device (Chrome Prompt API) responseConstraint. */
export function buildNslJsonSchema(ids: string[]) {
  return {
    type: "object",
    properties: {
      items: {
        type: "array",
        items: {
          type: "object",
          properties: {
            type: { type: "string", enum: ["sign", "fingerspell", "marker"] },
            id: { type: "string", enum: ids },
            direction: { type: "string", enum: ["to_self", "to_other"] },
            text: { type: "string" },
            kind: { type: "string", enum: ["question"] },
          },
          required: ["type"],
        },
      },
      unmapped: { type: "array", items: { type: "string" } },
    },
    required: ["items", "unmapped"],
  };
}
