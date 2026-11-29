/// <reference path="../database-types.d.ts" />

migrate((app) => {
    const collection = new Collection({
        type: "base",
        name: "bookings",
        listRule: null,
        viewRule: null,
        createRule: "",
        updateRule: null,
        deleteRule: null,
        fields: [
            { type: "text", name: "name", required: true, max: 200 },
            { type: "email", name: "email", required: true },
            { type: "text", name: "phone", max: 40 },
            {
                type: "select",
                name: "service",
                required: true,
                maxSelect: 1,
                values: ["Psychotherapy", "Coaching", "Consulting", "Not sure yet"],
            },
            {
                type: "select",
                name: "audience",
                maxSelect: 1,
                values: ["Individual", "Couple", "Leader", "Organization"],
            },
            {
                type: "select",
                name: "preferred_time",
                maxSelect: 1,
                values: ["Weekday mornings", "Weekday afternoons", "Weekday evenings", "Weekends", "Flexible"],
            },
            { type: "text", name: "message", max: 3000 },
            {
                type: "select",
                name: "status",
                maxSelect: 1,
                values: ["new", "contacted", "scheduled", "closed"],
            },
            { type: "autodate", name: "created", onCreate: true },
        ],
    });

    app.save(collection);
}, (app) => {
    const collection = app.findCollectionByNameOrId("bookings");
    app.delete(collection);
});
