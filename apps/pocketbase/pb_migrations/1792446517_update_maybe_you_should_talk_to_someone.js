/// <reference path="../pb_data/types.d.ts" />

const COVER_URL = "https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/158d74f64e2aaee76bcfc276d9a0db6c.png";
const AMAZON_URL = "https://www.amazon.co.uk/Maybe-You-Should-Talk-Someone/dp/191334892X?crid=23ZTWOAVB4MZ9&dib=eyJ2IjoiMSJ9.Ubg6t3YMAKGs8n5zepZfG43b1yOgYioUxKC6-Lbrl4QupgvM_K-Lk_vmH-KMJGufwdZcLmZAtILeHAKnwm96mTCvLlBuIkBszfXy2QsiOci-cw5mHQbESEYPxz3mbQcu_eHdTlZT_q-BNcoHcpUrgTKQW1w0zk8WDBAfq0g6VtGV6tWqFgnNjH14Z0Ea6OAxZWh5wlTzD5i_G6mEcn4enM675jDDiFh-Xil3ExBBzi4.NZGpdvFe5Bl2ovObfjBV4vQp_w8LG3AySFVcNRRo5bc&dib_tag=se&keywords=Maybe+You+Should+Talk+to+Someone&qid=1792446412&sprefix=maybe+you+should+talk+to+someone%2Caps%2C167&sr=8-1&linkCode=ll2&tag=andrewboyton-21&linkId=b29caee7bc3cbf3ed678b7eab729d79e&gaOptInStatus=true&ref_=as_li_ss_tl";

migrate(
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'Maybe You Should Talk to Someone' && author = 'Lori Gottlieb'",
    );
    if (books.length !== 1) {
      throw new Error(`Expected one Maybe You Should Talk to Someone book by Lori Gottlieb, found ${books.length}`);
    }

    books[0].set("cover_url", COVER_URL);
    books[0].set("amazon_url", AMAZON_URL);
    app.save(books[0]);
  },
  (app) => {
    // The previous cover and destination URL are not stored separately; rollback is manual.
  },
);
