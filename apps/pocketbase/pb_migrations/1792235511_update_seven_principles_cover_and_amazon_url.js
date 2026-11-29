/// <reference path="../pb_data/types.d.ts" />

const COVER_URL = "https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/aeb97bf3c77de8f50f96b0ca168ea77d.png";
const AMAZON_URL = "https://www.amazon.co.uk/Seven-Principles-Making-Marriage-Work/dp/1398718394?crid=1NGKPIXN3OZ6L&dib=eyJ2IjoiMSJ9.EGXSVoAWpWnUuMh6UuO_GV2mJceEfVRIr1Vsl-gDf141p9vIHkEdMNSYBHNBRRJ7H1rEyNjWbzVks6lABGacZglFHvwBlMM86e3BzhS8BYqmD1XM7K0OZZdEn5oaGP0oYknYEJP7ICJ84LSE_NWPR7pvF-ywlzMSo95gk5J5tS3pn2WMy7E9uX_noJTg-kRiwUZJVVSzA6unQcBPcZ4F-ETHkeSBqnaxLZUHchECqeY.AUSSUXeRCeRFuClH2sXfUNTwcT4BX4eW5IEtoYmwQvM&dib_tag=se&keywords=The+Seven+Principles+for+Making+Marriage+Work&qid=1792235423&sprefix=the+seven+principles+for+making+marriage+work%2Caps%2C447&sr=8-1&linkCode=ll2&tag=andrewboyton-21&linkId=9699fb363036f62212bc22c3f1013b0f&gaOptInStatus=true&ref_=as_li_ss_tl";

migrate(
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'The Seven Principles for Making Marriage Work' && author = 'John Gottman'",
    );
    if (books.length !== 1) {
      throw new Error(`Expected one Seven Principles book by John Gottman, found ${books.length}`);
    }

    books[0].set("cover_url", COVER_URL);
    books[0].set("amazon_url", AMAZON_URL);
    app.save(books[0]);
  },
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'The Seven Principles for Making Marriage Work' && author = 'John Gottman'",
    );
    for (const book of books) {
      if (book.get("cover_url") === COVER_URL) book.set("cover_url", "");
      if (book.get("amazon_url") === AMAZON_URL) book.set("amazon_url", "");
      app.save(book);
    }
  },
);
