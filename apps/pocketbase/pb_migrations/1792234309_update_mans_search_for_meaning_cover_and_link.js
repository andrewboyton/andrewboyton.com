/// <reference path="../pb_data/types.d.ts" />

const COVER_URL = "https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/e4d31b249f70e3bca69f2e19682bfb50.png";
const AMAZON_URL = "https://www.amazon.co.uk/Mans-Search-Meaning-classic-Holocaust/dp/1844132390?crid=ACQJ4FEM8H9X&dib=eyJ2IjoiMSJ9.Xt_3slIS75bpBVedUVlNXK4civURqHqRhVChcVlcdmEjPJE3XV4XAeKR2E0m7djnT_ChwaB48WjxRB89duFjtCGwRG_g6qrD84WJTYMvixdpFeJ5w4VgYRzxUiSB4woPtSFoARbymEHmzxkRL_H7tRjdQ7lm_Vhcr6il2Wd1GL6ISCmUxBV4E2diHZqzHw0teat9Nq0AySu1_6yUHnjoX4Y-2zMaUdcBxX3TKne9bQs.Pu4vzpeOG6g8e34JUA4IEqRsNQxJ8QpXg3N2W2J9wWo&dib_tag=se&keywords=man%27s+search+for+meaning+by+viktor+frankl+book&qid=1792234224&sprefix=man%27s+search+for+meaning+by+viktor+frankl+book%2Caps%2C230&sr=8-1&linkCode=ll2&tag=andrewboyton-21&linkId=52f64c40c4cf6dbadda48b6b3240dad8&gaOptInStatus=true&ref_=as_li_ss_tl";

migrate(
  (app) => {
    const books = app.findRecordsByFilter("books", "author = 'Viktor Frankl'");
    if (books.length !== 1 || books[0].get("title") !== "Man's Search for Meaning") {
      throw new Error(`Expected one Man's Search for Meaning book by Viktor Frankl, found ${books.length}`);
    }

    books[0].set("cover_url", COVER_URL);
    books[0].set("amazon_url", AMAZON_URL);
    app.save(books[0]);
  },
  (app) => {
    const books = app.findRecordsByFilter("books", "author = 'Viktor Frankl'");
    for (const book of books) {
      if (book.get("title") !== "Man's Search for Meaning") continue;
      if (book.get("cover_url") === COVER_URL) book.set("cover_url", "");
      if (book.get("amazon_url") === AMAZON_URL) book.set("amazon_url", "");
      app.save(book);
    }
  },
);
