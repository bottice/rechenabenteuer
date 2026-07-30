export const taskSchema = {
  type: "object",
  additionalProperties: false,
  required: ["title", "sceneAlt", "imagePrompt", "boards", "tasks"],
  properties: {
    title: { type: "string", minLength: 8, maxLength: 60 },
    sceneAlt: { type: "string", minLength: 8, maxLength: 120 },
    imagePrompt: { type: "string", minLength: 30, maxLength: 900 },
    boards: {
      type: "array",
      minItems: 2,
      maxItems: 2,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["title", "rows"],
        properties: {
          title: { type: "string", minLength: 2, maxLength: 28 },
          rows: {
            type: "array",
            minItems: 2,
            maxItems: 4,
            items: {
              type: "object",
              additionalProperties: false,
              required: ["label", "value"],
              properties: {
                label: { type: "string", minLength: 1, maxLength: 32 },
                value: { type: "string", minLength: 1, maxLength: 20 },
              },
            },
          },
        },
      },
    },
    tasks: {
      type: "array",
      minItems: 5,
      maxItems: 5,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["type", "prompt", "answer", "suffix", "hint", "equationTokens", "requireEquationInputs", "responseType", "options", "validation"],
        properties: {
          type: { type: "string", enum: ["read", "money", "steps", "multiply", "check"] },
          prompt: { type: "string", minLength: 12, maxLength: 220 },
          answer: { type: "string", minLength: 1, maxLength: 5 },
          suffix: { type: "string", maxLength: 16 },
          hint: { type: "string", minLength: 8, maxLength: 150 },
          equationTokens: {
            type: "array",
            maxItems: 9,
            items: { type: "string", maxLength: 12 },
          },
          requireEquationInputs: { type: "boolean" },
          responseType: { type: "string", enum: ["number", "binary", "multiple"] },
          options: {
            type: "array",
            maxItems: 4,
            items: { type: "string", minLength: 1, maxLength: 80 },
          },
          validation: {
            type: "object",
            additionalProperties: false,
            required: ["numbers", "operators", "claim", "correctOption"],
            properties: {
              numbers: {
                type: "array",
                minItems: 1,
                maxItems: 4,
                items: { type: "integer", minimum: 0, maximum: 100 },
              },
              operators: {
                type: "array",
                maxItems: 3,
                items: { type: "string", enum: ["+", "-", "*"] },
              },
              claim: { type: "integer", minimum: 0, maximum: 100 },
              correctOption: { type: "integer", minimum: 0, maximum: 3 },
            },
          },
        },
      },
    },
  },
};
