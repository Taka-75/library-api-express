const { z } = require("zod");

const bookSchema = z.object({
    title: z.string().min(1),
    author_id: z.string().min(1),
    isbn: z.string().optional(),
    publication_year: z.number().int().optional(),
    genre: z.string().optional(),
    pages: z.number().int().positive().optional(),
    available: z.boolean().optional()
})

module.exports = bookSchema;