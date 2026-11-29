/// <reference path="../pb_data/types.d.ts" />

const RECOMMENDATION =
  "Love's Executioner shows real people facing life's hardest truths in therapy, proving honesty, imperfection and courage can lead to growth.";
const BEST_FOR = "Therapists and clients curious about what makes therapy work";

migrate(
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = \"Love's Executioner\" && author = 'Irvin D. Yalom'",
    );
    if (books.length !== 1) {
      throw new Error(
        `Expected one Love's Executioner book record, found ${books.length}`,
      );
    }

    const book = books[0];
    if (book.get("why") === RECOMMENDATION && book.get("best_for") === BEST_FOR)
      return;

    book.set("why", RECOMMENDATION);
    book.set("best_for", BEST_FOR);
    app.save(book);
  },
  (app) => {
    // Intentionally one-way: preserve any recommendation/best_for text already present.
  },
);
