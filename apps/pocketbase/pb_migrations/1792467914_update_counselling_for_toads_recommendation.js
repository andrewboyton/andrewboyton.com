/// <reference path="../pb_data/types.d.ts" />

const RECOMMENDATION = "Counselling for Toads gently shows what counselling feels like, making TA ideas memorable and proving that real change is possible.";

migrate(
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'Counselling for Toads' && author = 'Robert de Board'",
    );
    if (books.length !== 1) {
      throw new Error(`Expected one Counselling for Toads book by Robert de Board, found ${books.length}`);
    }

    if (books[0].get("why") !== RECOMMENDATION) {
      books[0].set("why", RECOMMENDATION);
      app.save(books[0]);
    }
  },
  (app) => {
    // Intentionally leave the recommendation unchanged on rollback because the prior value may vary by database.
  },
);
