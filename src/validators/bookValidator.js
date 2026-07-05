const { z } = require("zod");

const bookSchema = z.object({
    title: z.string().min(1, "Title is required"),
    author_id: z.string().min(1, "Author ID is required"),
    isbn: z.string().optional(),
    publication_year: z.number().int().optional(),
    genre: z.string().optional(),
    pages: z.number().int().positive().optional(),
    available: z.boolean().optional()
})

module.exports = bookSchema;