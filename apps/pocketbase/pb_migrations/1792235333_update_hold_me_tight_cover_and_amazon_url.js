/// <reference path="../pb_data/types.d.ts" />

const COVER_URL = "https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/38af12683c4c48e16d82273b5f3add5a.png";
const AMAZON_URL = "https://www.amazon.co.uk/Hold-Me-Tight-Successful-Relationships/dp/0749955481?crid=2POQX8LCSTAMS&dib=eyJ2IjoiMSJ9.9Wd8z3sM52bBHNusb7qkAxF8v7Lpf0EpDILB-it5ITKJeZhlz8qXwITEuwyyOttJu-ip3NQvLtXirzkGk7iAMhMLAqJGfRqy6ka_Kx0wQLwg1obNwK3KjM-WxmPYiJyaUS_EWGHARHy2gBqCCl19uRGd7BG7d33LOSXRl6Aj0uLfhqN9dbYBXMJeD5TTfll17cfJNu44M4mRIQB2mImVMQ2cwy2AWnrUA2u8HZZrJAM.XnsnMDdh5qS1JWgvZz1HGAvtN3O6um3WBmnYAO9PDIg&dib_tag=se&keywords=Hold+Me+Tight&qid=1792235194&sprefix=hold+me+tight%2Caps%2C616&sr=8-1&linkCode=ll2&tag=andrewboyton-21&linkId=eadde0123ebe0a163259a180ce875acd&gaOptInStatus=true&ref_=as_li_ss_tl";

migrate(
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'Hold Me Tight' && author = 'Sue Johnson'",
    );
    if (books.length !== 1) {
      throw new Error(`Expected one Hold Me Tight book by Sue Johnson, found ${books.length}`);
    }

    books[0].set("cover_url", COVER_URL);
    books[0].set("amazon_url", AMAZON_URL);
    app.save(books[0]);
  },
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'Hold Me Tight' && author = 'Sue Johnson'",
    );
    for (const book of books) {
      if (book.get("cover_url") === COVER_URL) book.set("cover_url", "");
      if (book.get("amazon_url") === AMAZON_URL) book.set("amazon_url", "");
      app.save(book);
    }
  },
);
