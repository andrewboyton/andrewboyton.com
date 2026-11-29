/// <reference path="../pb_data/types.d.ts" />

const COVER_URL = "https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/996719a733df7109e7477e4d2027cf29.png";
const AMAZON_URL = "https://www.amazon.co.uk/Loves-Executioner-Irvin-D-Yalom/dp/014197544X?pd_rd_i=014197544X&pd_rd_w=2nGyX&content-id=amzn1.sym.38d3f6fc-85e7-410c-b401-86449a3fbc4c%3Aamzn1.symc.70414431-cb84-4353-b3a2-572da1d4b405&pf_rd_p=38d3f6fc-85e7-410c-b401-86449a3fbc4c&pf_rd_r=6ZZ93Q6716MXP7VSWYMT&pd_rd_wg=LGOCG&pd_rd_r=1fc8da0c-c001-4d93-82b0-7653f3819d04&linkCode=ll2&tag=andrewboyton-21&linkId=b424233c2747f4ac2560bb5a75876c04&gaOptInStatus=true&ref_=as_li_ss_tl";

migrate(
  (app) => {
    const collection = app.findCollectionByNameOrId("books");
    const existing = app.findRecordsByFilter(
      "books",
      "title = \"Love's Executioner\" && author = 'Irvin D. Yalom'",
    );
    if (existing.length > 0) {
      throw new Error("Love's Executioner is already in the books collection");
    }

    const r = new Record(collection);
    r.set("id", "book00000000012");
    r.set("title", "Love's Executioner");
    r.set("author", "Irvin D. Yalom");
    r.set("topics", ["Therapy"]);
    r.set("cover_url", COVER_URL);
    r.set("amazon_url", AMAZON_URL);
    r.set("why", "");
    r.set("best_for", "");
    r.set("featured", false);
    r.set("sort_order", 11);
    app.save(r);
  },
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = \"Love's Executioner\" && author = 'Irvin D. Yalom'",
    );
    for (const book of books) {
      app.delete(book);
    }
  },
);
