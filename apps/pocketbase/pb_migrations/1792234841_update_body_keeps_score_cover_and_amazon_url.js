/// <reference path="../pb_data/types.d.ts" />

const COVER_URL = "https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/47284e16ea18d0c7fe549f94cfa6d77e.png";
const AMAZON_URL = "https://www.amazon.co.uk/Body-Keeps-Score-Transformation-Trauma/dp/0141978619?crid=6YJ5ZTQSICKD&dib=eyJ2IjoiMSJ9.YulqD7Hk3-gU9XIdYyQ_wNYrLzzEbyGQ1hF1EhgMXtOmFrj4Nr0Ck-3xfh7Wqh6U3gRI4S97xvGKrSVdbnq_f3ovV_01s3HoOThkE5RBuvb3uun_uGDq6yX0SuGmd2BrHTu2NwGrBUMufJU1NrE6c5M7N4lN-TFQ9l2u3DO6bTpfNglk1P10MHger1_aHgqPGJl6ZApgLI7EVqJTMglW2-gE4I1On1uJql1s3cpbGVA.5JxwEWaIWIbMMmBbZ6S_aSDQzRRJHjbKv8Nxi-ihPSs&dib_tag=se&keywords=The+Body+Keeps+the+Score&qid=1792234449&sprefix=the+body+keeps+the+score%2Caps%2C257&sr=8-1&linkCode=ll2&tag=andrewboyton-21&linkId=3b2f21ee860770ac4a085fa5ded9a37a&gaOptInStatus=true&ref_=as_li_ss_tl";

migrate(
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'The Body Keeps the Score' && author = 'Bessel van der Kolk'",
    );
    if (books.length !== 1) {
      throw new Error(`Expected one The Body Keeps the Score book by Bessel van der Kolk, found ${books.length}`);
    }

    books[0].set("cover_url", COVER_URL);
    books[0].set("amazon_url", AMAZON_URL);
    app.save(books[0]);
  },
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'The Body Keeps the Score' && author = 'Bessel van der Kolk'",
    );
    for (const book of books) {
      if (book.get("cover_url") === COVER_URL) book.set("cover_url", "");
      if (book.get("amazon_url") === AMAZON_URL) book.set("amazon_url", "");
      app.save(book);
    }
  },
);
