const express = require('express');
const { PrismaClient } = require("@prisma/client");
const bookSchema = require("../validators/bookValidator");

const router = express.Router();
const prisma = new PrismaClient();


router.get("/", async (req, res, next) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const books = await prisma.book.findMany({
            skip,
            take: limit,
            include: { author: true }
        });

        res.json({
            page,
            limit,
            data: books
        });
    } catch(err) {
        next(err);
    }
});

router.get("/search", async (req, res, next) => {
    try {
        const q = req.query.q || "";

        const books = await prisma.book.findMany({
            where: {
                title: {
                    contains: q
                }
            },
            include: { author: true }
        });

        res.json(books);
    } catch (err) {
        next(err);
    }
});

router.get("/:id", async (req, res, next) => {
    try {
        const book = await prisma.book.findUnique({
            where: { id: req.params.id },
            include: { author: true }
        });

        if (!book) {
            return res.status(404).json({ error: "Book not found"});
        }

        res.json(book);
    } catch (err) {
        next(err);
    }
});

router.post("/", async (req, res, next) => {
    try {
        const data = bookSchema.parse(req.body);

        const book = await prisma.book.create({ data });

        res.status(201).json(book);
    } catch (err) {
        next(err);
    }
});

router.put("/:id", async (req, res, next) => {
    try {
        const data = bookSchema.partial().parse(req.body);

        const book = await prisma.book.update({
            where: {id: req.params.id },
            data
        });

        res.json(book);
    } catch (err) {
        next(err);
    }
});

router.delete("/:id", async (req, res, next) => {
    try {
        await prisma.book.delete({
            where: { id: req.params.id }
        });

        res.status(204).send();
    } catch (err) {
        next(err);
    }
});

module.exports = router;