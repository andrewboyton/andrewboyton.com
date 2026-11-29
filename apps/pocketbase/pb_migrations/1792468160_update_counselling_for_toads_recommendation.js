/// <reference path="../pb_data/types.d.ts" />

const PREVIOUS_RECOMMENDATION = "Counselling for Toads gently shows what counselling feels like, making TA ideas memorable and proving that real change is possible.";
const RECOMMENDATION = "Counselling for Toads gently shows what counselling looks and feels like, introduces technical terms for TA and shows what changes are possible.";

migrate(
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'Counselling for Toads' && author = 'Robert de Board'",
    );
    if (books.length !== 1) {
      throw new Error(`Expected one Counselling for Toads book by Robert de Board, found ${books.length}`);
    }

    books[0].set("why", RECOMMENDATION);
    app.save(books[0]);
  },
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'Counselling for Toads' && author = 'Robert de Board'",
    );
    if (books.length !== 1) {
      throw new Error(`Expected one Counselling for Toads book by Robert de Board, found ${books.length}`);
    }

    books[0].set("why", PREVIOUS_RECOMMENDATION);
    app.save(books[0]);
  },
);
