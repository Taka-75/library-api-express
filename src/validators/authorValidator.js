const { z } = require("zod");

const authorSchema = z.object({
    name: z.string().min(1, "Name is required"),
    birth_year: z. number().int().optional(),
    nationality: z.string().optional(),
    biography: z.string().optional()
});

module.exports = authorSchema;