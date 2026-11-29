/// <reference path="../pb_data/types.d.ts" />

const COVER_URL = "https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/b9af573d812f3d127a2cd08dbd965272.png";

migrate(
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'Games People Play' && author = 'Eric Berne'",
    );
    if (books.length !== 1) {
      throw new Error(`Expected one Games People Play book by Eric Berne, found ${books.length}`);
    }

    books[0].set("cover_url", COVER_URL);
    app.save(books[0]);
  },
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'Games People Play' && author = 'Eric Berne'",
    );
    for (const book of books) {
      if (book.get("cover_url") === COVER_URL) {
        book.set("cover_url", "");
        app.save(book);
      }
    }
  },
);
