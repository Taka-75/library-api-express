const express = require('express');
const { PrismaClient} = require('@prisma/client');
const authorSchema = require('../validators/authorValidator');

const router = express.Router();
const prisma = new PrismaClient();

router.get("/", async (req, res, next) => {
    try {
        const authors = await prisma.author.findMany();
        res.json(authors);
    } catch (err) {
        next(err);
    }
});

router.get('/:id', async (req, res, next) => {
    try {
        const author = await prisma.author.findunique({
            where: { id: req.params.id }
        });

        if (!author) {
            return res.status(404).json({ error: "Author not found" });
        }

        res.json(author);
    } catch (error) {
        next(error);
    }
});

router.post('/', async (req, res, next) => {
    try {
        const data = authorSchema.parse(req.body);

        const author = await prisma.author.create({ data });

        res.status(201).json(author);
    } catch (err) {
        next(err);
    }
});

router.put("/:id", async (req, res, next) => {
    try {
        const data = authorSchema.partial().parse(req.body);

        const author = await prisma.author.update({
            where: { id: req.params.id },
            data
        });

        res.json(author);
    } catch (err) {
        next(err);
    }
});

router.delete('/:id', async (req, res, next) => {
    try {
        await prisma.author.delete({
            where: { id: req.params.id }
        });

        res.status(204).send();
    } catch (err) {
        next(err);
    }
});

router.get('/:id/books', async (req, res, next) => {
    try {
        const books = await prisma.book.findMany({
            where: { author_id: req.params.id }
        });

        res.json(books);
    } catch (err) {
        next(err);
    }
});

module.exports = router;