/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
    const collection = app.findCollectionByNameOrId("bookings");
    const field = collection.fields.getByName("service");
    field.values = ["Counselling", "Psychotherapy", "Coaching", "Consulting", "Not sure yet", "General Enquiry"];
    app.save(collection);
}, (app) => {
    const collection = app.findCollectionByNameOrId("bookings");
    const field = collection.fields.getByName("service");
    field.values = ["Psychotherapy", "Coaching", "Consulting", "Not sure yet"];
    app.save(collection);
});
