/// <reference path="../pb_data/types.d.ts" />

const RECOMMENDATION = "TA Today is the trusted, beginner-friendly guide that helps you understand your patterns between sessions and choose new responses.";
const PREVIOUS_WHY = "[Andrew will add his personal recommendation here. This is a placeholder — edit the 'why' field in this book record to replace it.]";

migrate(
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'TA Today' && author = 'Ian Stewart & Vann Joines'",
    );
    if (books.length !== 1) {
      throw new Error(`Expected one TA Today book by Ian Stewart & Vann Joines, found ${books.length}`);
    }

    books[0].set("why", RECOMMENDATION);
    app.save(books[0]);
  },
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'TA Today' && author = 'Ian Stewart & Vann Joines'",
    );
    for (const book of books) {
      if (book.get("why") === RECOMMENDATION) {
        book.set("why", PREVIOUS_WHY);
        app.save(book);
      }
    }
  },
);
