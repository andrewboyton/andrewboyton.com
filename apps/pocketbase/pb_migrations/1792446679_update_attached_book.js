/// <reference path="../pb_data/types.d.ts" />

const COVER_URL = "https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/e8fdea00d2f902b4316c51c479aeb9c4.png";
const AMAZON_URL = "https://www.amazon.co.uk/Attached-Anxious-Avoidant-science-attachment/dp/1529032172?crid=TLR77UR1E4GV&dib=eyJ2IjoiMSJ9.tEjVmTMogc0D14_LH3wvhaRvqP_JcEDU2t6MKh75yv6XLMiQg5ZLeZvsAdvfa9_uDPrksRAjXCQ2fXkU7Z1xT4IW5A6msbi15nmcPWMSZOQTgZFvsLn47qKK12TMsje8avy4dqR6xj02rryUP2E1cX53_YzBXfWciq3Z3vs1iEpKD6a1IZFlJ2i-o9Ug4TEhmh9h1sv92PWl22grn99DDQwIjlfwdk0sbV-oJupJYRk.i2tlvSG_3_GMzMgSKwZjv_3iYZQ-YNTLCM1fZ_umwkE&dib_tag=se&keywords=attached&qid=1792446555&s=books&sprefix=attached%2Cstripbooks%2C152&sr=1-1&linkCode=ll2&tag=andrewboyton-21&linkId=7a990e569f2e125db2709fbae41186ee&gaOptInStatus=true&ref_=as_li_ss_tl";

migrate(
  (app) => {
    const books = app.findRecordsByFilter(
      "books",
      "title = 'Attached' && author = 'Amir Levine & Rachel Heller'",
    );
    if (books.length !== 1) {
      throw new Error(`Expected one Attached book by Amir Levine & Rachel Heller, found ${books.length}`);
    }

    books[0].set("cover_url", COVER_URL);
    books[0].set("amazon_url", AMAZON_URL);
    app.save(books[0]);
  },
  (app) => {
    // The previous cover and destination URL are not stored separately; rollback is manual.
  },
);
