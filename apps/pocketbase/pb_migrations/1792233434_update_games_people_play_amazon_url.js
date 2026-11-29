/// <reference path="../pb_data/types.d.ts" />

const AMAZON_URL = "https://www.amazon.co.uk/Games-People-Play-Psychology-Relationships/dp/0241257476?&linkCode=ll2&tag=andrewboyton-21&linkId=6b9efc9a10d19d6081a93bf4ca3ee744&gaOptInStatus=true&ref_=as_li_ss_tl";

migrate(
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'Games People Play' && author = 'Eric Berne'",
    );
    if (books.length !== 1) {
      throw new Error(`Expected one Games People Play book by Eric Berne, found ${books.length}`);
    }

    books[0].set("amazon_url", AMAZON_URL);
    app.save(books[0]);
  },
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'Games People Play' && author = 'Eric Berne'",
    );
    for (const book of books) {
      if (book.get("amazon_url") === AMAZON_URL) {
        book.set("amazon_url", "");
        app.save(book);
      }
    }
  },
);
