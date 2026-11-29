/// <reference path="../pb_data/types.d.ts" />

const COVER_URL = "https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/98908fc1541cb6c82044970d887cf935.png";
const AMAZON_URL = "https://www.amazon.co.uk/Gift-Therapy-generation-therapists-Reflections/dp/0749923733?crid=30Q2YTPAGA74F&dib=eyJ2IjoiMSJ9.vUi5qUnoG9g5VKnLjR5dOKI78weRRX7fBmIW0x2GxoocMlb_e7uEC63nAGgh5axMym-FByHdcI8TXWqred4RMDsMeaHhAHRCYH7HHXjPjNvsJ83jVZhXnWAtNf9fdtNBGcQSk_Vf2H_KBdWKmfKfmqJwisz-mhEYJnOgcbbSJXetz2tMaPX7JyKHEQqVAco3JveWUfoSKZ_RW1ApP_Qihmct6IoJSI4e6XZSEJZbqT4.jTfWUQveAFIoC8onNyMvSB6UxpWH8_FvtyYXQRTXbGs&dib_tag=se&keywords=gift+of+therapy&qid=1792308044&s=books&sprefix=gift+of+therapy%2Cstripbooks%2C443&sr=1-1&linkCode=ll2&tag=andrewboyton-21&linkId=aab2d74391778a0664eba52313775c22&gaOptInStatus=true&ref_=as_li_ss_tl";

migrate(
  (app) => {
    const collection = app.findCollectionByNameOrId("books");
    const existing = app.findRecordsByFilter(
      "books",
      "title = 'The Gift of Therapy' && author = 'Irvin D. Yalom'",
    );
    if (existing.length > 0) {
      throw new Error("The Gift of Therapy is already in the books collection");
    }

    const r = new Record(collection);
    r.set("id", "book00000000011");
    r.set("title", "The Gift of Therapy");
    r.set("author", "Irvin D. Yalom");
    r.set("topics", ["Therapy", "Personal Growth"]);
    r.set("cover_url", COVER_URL);
    r.set("amazon_url", AMAZON_URL);
    r.set("why", "[Andrew will add his personal recommendation here. This is a placeholder — edit the 'why' field in this book record to replace it.]");
    r.set("best_for", "Therapists and clients curious about what makes therapy work");
    r.set("featured", false);
    r.set("sort_order", 10);
    app.save(r);
  },
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'The Gift of Therapy' && author = 'Irvin D. Yalom'",
    );
    for (const book of books) {
      app.delete(book);
    }
  },
);
