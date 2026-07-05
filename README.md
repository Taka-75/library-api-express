# Library API

## Description

This is a REST API for manging books and authors in a library system.


## Tech Stack

- Express.js / Django
- SQLite
- Prisma / Django ORM
- Zod / Django REST Framework serializers
- Jest / Django Test Client


## Features

- CRUD operations for books
- CRUD operations for authors
- Search books by title
- Get books by author
- Pagination
- Validation
- Error handling
- API documentation
- Automated tests


## Setup

### Express.js

```bash
npm install
npx prisma migrate dev
npm run dev
```

### Django

```bash
pip install django djangorestframework
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```


## Example Request

### POST /api/authors

```json
{
  "name": "George Orwell",
  "birth_year": 1903,
  "nationality": "British",
  "biography": "Author of 1984 and Animal Farm."
}
```


## Error Example

```json
{
  "error": "Validation error",
  "details": [
    {
      "message": "Title is required"
    }
  ]
}
```