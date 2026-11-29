/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
    const collection = app.findCollectionByNameOrId("bookings");
    const field = collection.fields.getByName("audience");
    field.values = ["Individual", "Couple", "Family", "Group", "Leader", "Organisation"];
    app.save(collection);
}, (app) => {
    const collection = app.findCollectionByNameOrId("bookings");
    const field = collection.fields.getByName("audience");
    field.values = ["Individual", "Couple", "Family", "Leader", "Organisation"];
    app.save(collection);
});
