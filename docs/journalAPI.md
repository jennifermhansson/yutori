```ts
interface JournalPost {
    id: string
    created: number // unix timestamp in seconds
    date: string // 2026-05-18, in user's local timezone
    isFavorite: boolean
    title?: string
    body: string    
}

interface JournalPostInput {
    date: string // 2026-05-18
    title?: string
    body: string
}

interface JournalPatchInput {    
    title?: string
    body?: string
    isFavorite?: boolean
}
```


GET /me/journals/
GET /me/journals/?limit=20&page=1
GET /me/journals/?limit=20&page=1&onlyFavorites=true
GET /me/journals/?limit=20&page=1&search=hello
default filters: limit=20, page=1, onlyFavorites=undefined, search=undefined
returns: JournalPost[] ordered by `created`

search looks in: title, body, date

```json
[
  {
    "id": "3ns324ef3s5",
    "created": 1779220745,
    "date": "2026-05-18",    
    "title": "asdfsdf",
    "body": "sdfsdfdsf"
  },
  // ...
]
```

GET /me/journals/${id}
returns: JournalPost
returns 404 if not found

POST /me/journals/
body: JournalPostInput
returns: JournalPost

PATCH /me/journals/${id}
body: JournalPatchInput
returns: JournalPost

DELETE /me/journals/${id}
DELETE /me/journals/${id1},${id2},${id3}
returns: void
