/// <reference path="../pb_data/types.d.ts" />

const COVER_URL = "https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/c8abea00c4ecc96eab90dc6731ac05c3.png";
const AMAZON_URL = "https://www.amazon.co.uk/Examined-Life-Lose-Find-Ourselves/dp/0099549034?crid=3RDQQARGMV19Y&dib=eyJ2IjoiMSJ9.QZRwim0uMe9plUrmFnyY_eU9KUaDgb5DcSH132_Dk3Evcj12R0Ly2yUTgJO4z6sN.MjrEeeyrgTF4t_zvyf6nx_UC7zuoqt6bxemhDwfdaD8&dib_tag=se&keywords=The+Examined+Life%3A+How+We+Lose+and+Find+Ourselves&qid=1792446263&s=books&sprefix=the+examined+life+how+we+lose+and+find+ourselves%2Cstripbooks%2C137&sr=1-1&linkCode=ll2&tag=andrewboyton-21&linkId=e37852a7dc99b9dc81b99c11cd0e4104&gaOptInStatus=true&ref_=as_li_ss_tl";

migrate(
  (app) => {
    const collection = app.findCollectionByNameOrId("books");
    const existing = app.findRecordsByFilter(
      "books",
      "title = 'The Examined Life: How We Lose and Find Ourselves' && author = 'Stephen Grosz'",
    );
    if (existing.length > 0) {
      throw new Error("The Examined Life is already in the books collection");
    }

    const r = new Record(collection);
    r.set("id", "book00000000013");
    r.set("title", "The Examined Life: How We Lose and Find Ourselves");
    r.set("author", "Stephen Grosz");
    r.set("topics", ["Therapy", "Personal Growth"]);
    r.set("cover_url", COVER_URL);
    r.set("amazon_url", AMAZON_URL);
    r.set("why", "");
    r.set("best_for", "");
    r.set("featured", false);
    r.set("sort_order", 12);
    app.save(r);
  },
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'The Examined Life: How We Lose and Find Ourselves' && author = 'Stephen Grosz'",
    );
    for (const book of books) {
      app.delete(book);
    }
  },
);
