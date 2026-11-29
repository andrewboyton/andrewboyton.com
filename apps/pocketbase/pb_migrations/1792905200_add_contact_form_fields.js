/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
    const collection = app.findCollectionByNameOrId("bookings");

    // Add "Couples counselling" as a service option for the contact form.
    const service = collection.fields.getByName("service");
    service.values = [
        "Counselling",
        "Psychotherapy",
        "Couples counselling",
        "Coaching",
        "Consulting",
        "Not sure yet",
        "General Enquiry",
    ];

    // Add a "format" select for the in-person / online preference.
    collection.fields.add(
        new SelectField({
            name: "format",
            maxSelect: 1,
            values: ["Leamington Spa", "Online", "Either"],
        })
    );

    app.save(collection);
}, (app) => {
    const collection = app.findCollectionByNameOrId("bookings");

    const service = collection.fields.getByName("service");
    service.values = [
        "Counselling",
        "Psychotherapy",
        "Coaching",
        "Consulting",
        "Not sure yet",
        "General Enquiry",
    ];

    collection.fields.removeByName("format");

    app.save(collection);
});
