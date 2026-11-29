/// <reference path="../pb_data/types.d.ts" />

const COVER_URL = "https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/7995b0deb79627be94ed7a68b7e1994b.png";
const AMAZON_URL = "https://www.amazon.co.uk/Today-New-Introduction-Transactional-Analysis/dp/1870244028?crid=PT7ABWJ17Y0N&dib=eyJ2IjoiMSJ9.0hvag4rBSKm2ft-ouTWlUy43nZzppsVvIjIfL99iXuz7rPmkbCb5A39-YPKjaPRU2h8PX4jX7pkIw9GNsaRUjT7lodio7KgJUjP_0e_Uz4E.ZcwbegI-8tlVBiAwOtoQ1I6MqIit2cZgu1sZ2Cju3Ww&dib_tag=se&keywords=TA+Today&qid=1792233841&s=books&sprefix=ta+today%2Cstripbooks%2C317&sr=1-1&linkCode=ll2&tag=andrewboyton-21&linkId=5d72638e3abd45a60635a048a71a025d&gaOptInStatus=true&ref_=as_li_ss_tl";

migrate(
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'TA Today' && author = 'Ian Stewart & Vann Joines'",
    );
    if (books.length !== 1) {
      throw new Error(`Expected one TA Today book by Ian Stewart & Vann Joines, found ${books.length}`);
    }

    books[0].set("cover_url", COVER_URL);
    books[0].set("amazon_url", AMAZON_URL);
    app.save(books[0]);
  },
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'TA Today' && author = 'Ian Stewart & Vann Joines'",
    );
    for (const book of books) {
      if (book.get("cover_url") === COVER_URL) book.set("cover_url", "");
      if (book.get("amazon_url") === AMAZON_URL) book.set("amazon_url", "");
      app.save(book);
    }
  },
);
