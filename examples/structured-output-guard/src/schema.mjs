/** Example schema: triage a support ticket. additionalProperties:false rejects invented fields. */
export const ticketSchema = {
  type: 'object',
  properties: {
    category: { enum: ['billing', 'bug', 'feature-request', 'other'] },
    priority: { enum: ['low', 'normal', 'high'] },
    summary: { type: 'string', minLength: 5, maxLength: 200 },
  },
  required: ['category', 'priority', 'summary'],
  additionalProperties: false,
};
export const examplePrompt = 'Triage this support ticket: "I was charged twice for my March invoice, please fix ASAP."';
