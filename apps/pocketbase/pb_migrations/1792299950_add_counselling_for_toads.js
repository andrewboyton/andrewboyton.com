/// <reference path="../pb_data/types.d.ts" />

// Adds "Counselling for Toads" by Robert de Board as the first book on the
// Recommended Reading page. `sort_order: 0` places it above the existing
// starter books (which start at sort_order 1). Cover image and Amazon link
// are left empty as clearly labelled placeholders for Andrew to fill in via
// the PocketBase admin dashboard, matching the original starter-book pattern.

migrate((app) => {
    const collection = app.findCollectionByNameOrId("books");

    const r = new Record(collection);
    r.set("id", "book00000000009");
    r.set("title", "Counselling for Toads");
    r.set("author", "Robert de Board");
    r.set("topics", ["Transactional Analysis", "Therapy"]);
    r.set("why", "[Andrew will add his personal recommendation here. This is a placeholder — edit the 'why' field in this book record to replace it.]");
    r.set("best_for", "An accessible, story-led introduction to Transactional Analysis and the counselling process");
    r.set("featured", false);
    r.set("sort_order", 0);
    app.save(r);
}, (app) => {
    const books = app.findRecordsByFilter(
        "books",
        "title = 'Counselling for Toads' && author = 'Robert de Board'",
    );
    for (const book of books) {
        app.delete(book);
    }
});
