/// <reference path="../pb_data/types.d.ts" />

const COVER_URL = "https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/9d09f34dce32aa70e8f27278feb2397d.png";
const AMAZON_URL = "https://www.amazon.co.uk/General-Theory-Love-Vintage/dp/0375709223?crid=1AGQ1EC65I8O7&dib=eyJ2IjoiMSJ9.OKMFehL3H2XGf7JMD3L_DEJtD-QX0hvVDzbMi5mMmKPGjHj071QN20LucGBJIEps.8oxQjSzD5KWUt0_kpoDZ3_GM9vON3hRUaUqHqkhGmvo&dib_tag=se&keywords=general+theory+of+love&qid=1792307776&s=books&sprefix=general+theory+of+love%2Cstripbooks%2C306&sr=1-1&linkCode=ll2&tag=andrewboyton-21&linkId=010ab53145c224fb3e6bda9ed92e7ce0&gaOptInStatus=true&ref_=as_li_ss_tl";

migrate(
  (app) => {
    const collection = app.findCollectionByNameOrId("books");
    const existing = app.findRecordsByFilter(
      "books",
      "title = 'A General Theory of Love' && author = 'Thomas Lewis, Fari Amini and Richard Lannon'",
    );
    if (existing.length > 0) {
      throw new Error("A General Theory of Love is already in the books collection");
    }

    const r = new Record(collection);
    r.set("id", "book00000000010");
    r.set("title", "A General Theory of Love");
    r.set("author", "Thomas Lewis, Fari Amini and Richard Lannon");
    r.set("topics", ["Attachment", "Relationships", "Personal Growth"]);
    r.set("cover_url", COVER_URL);
    r.set("amazon_url", AMAZON_URL);
    r.set("why", "[Andrew will add his personal recommendation here. This is a placeholder — edit the 'why' field in this book record to replace it.]");
    r.set("best_for", "Understanding how attachment and emotion shape the brain and close relationships");
    r.set("featured", false);
    r.set("sort_order", 9);
    app.save(r);
  },
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'A General Theory of Love' && author = 'Thomas Lewis, Fari Amini and Richard Lannon'",
    );
    for (const book of books) {
      app.delete(book);
    }
  },
);
