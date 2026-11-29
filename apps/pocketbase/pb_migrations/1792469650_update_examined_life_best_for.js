/// <reference path="../pb_data/types.d.ts" />

const BEST_FOR = "Therapists and clients curious about what makes therapy work";

migrate(
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'The Examined Life: How We Lose and Find Ourselves' && author = 'Stephen Grosz'",
    );
    if (books.length !== 1) {
      throw new Error(`Expected one The Examined Life book by Stephen Grosz, found ${books.length}`);
    }

    books[0].set("best_for", BEST_FOR);
    app.save(books[0]);
  },
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'The Examined Life: How We Lose and Find Ourselves' && author = 'Stephen Grosz'",
    );
    for (const book of books) {
      if (book.get("best_for") === BEST_FOR) {
        book.set("best_for", "");
        app.save(book);
      }
    }
  },
);
