/// <reference path="../pb_data/types.d.ts" />

const RECOMMENDATION = "The Gift of Therapy offers a therapist’s perspective, showing that a genuine, human relationship is at the heart of change.";

migrate(
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'The Gift of Therapy' && author = 'Irvin D. Yalom'",
    );
    if (books.length !== 1) {
      throw new Error(`Expected one Gift of Therapy book record, found ${books.length}`);
    }

    const book = books[0];
    if (book.get("why") === RECOMMENDATION) return;

    book.set("why", RECOMMENDATION);
    app.save(book);
  },
  (app) => {
    // Intentionally one-way: preserve any recommendation that was already present.
  },
);
