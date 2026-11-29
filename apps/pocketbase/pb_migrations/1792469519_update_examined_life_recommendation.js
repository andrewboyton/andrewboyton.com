/// <reference path="../pb_data/types.d.ts" />

const RECOMMENDATION = "The Examined Life shows, offers moving stories, how unspoken experiences shape us and how telling them helps us change.";

migrate(
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'The Examined Life: How We Lose and Find Ourselves' && author = 'Stephen Grosz'",
    );
    if (books.length !== 1) {
      throw new Error(`Expected one The Examined Life book by Stephen Grosz, found ${books.length}`);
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
