/// <reference path="../pb_data/types.d.ts" />

const COVER_URL = "https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/91b1084b7664d0f016d8a1758041529f.png";
const AMAZON_URL = "https://www.amazon.co.uk/Counselling-Toads-Psychological-Robert-Board/dp/0415174295?crid=3W2EGRLB62GFH&dib=eyJ2IjoiMSJ9.5t5H7RYkffi3s6L4tLFuRH9u12otNaKeADxTgLwYSRVjaEO8s45m7Rs3xZVecHl4nyYKuUYwpqhF6BYrLV37q6Q6MQZn_R8UQve4Ui0ku9nfZrN3b8nHZ1qw_-U9H8bOg6BIPUoG7Dxyw-barvhKwE6dNVSun2sWm7QcK7n0uGCstGdWbIdG1lwL-Jh5dulqgnHhj9cQUeO5UmjwXXEfgnGZpUk-0uL2A5qcZtnG84w.JjRR60LG_2k6WnWncgZ4bbcZr1E27BYuV7igU4DkxA4&dib_tag=se&keywords=counselling+for+toads&qid=1792299965&sprefix=counselling+for+%2Caps%2C208&sr=8-1&linkCode=ll2&tag=andrewboyton-21&linkId=c7571fea9c4320d2eac9c464c9d63349&gaOptInStatus=true&ref_=as_li_ss_tl";

migrate(
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'Counselling for Toads' && author = 'Robert de Board'",
    );
    if (books.length !== 1) {
      throw new Error(`Expected one Counselling for Toads book by Robert de Board, found ${books.length}`);
    }

    books[0].set("cover_url", COVER_URL);
    books[0].set("amazon_url", AMAZON_URL);
    app.save(books[0]);
  },
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'Counselling for Toads' && author = 'Robert de Board'",
    );
    for (const book of books) {
      if (book.get("cover_url") === COVER_URL) book.set("cover_url", "");
      if (book.get("amazon_url") === AMAZON_URL) book.set("amazon_url", "");
      app.save(book);
    }
  },
);
