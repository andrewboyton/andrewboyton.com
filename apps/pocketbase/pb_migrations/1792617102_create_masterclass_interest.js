/// <reference path="../pb_data/types.d.ts" />

// "From Dating to Relating" masterclass interest registrations.
//
// Anonymous public form: anyone may register their interest; nobody can list,
// view, update or delete registrations through the REST API. Andrew reads
// submissions through the PocketBase admin dashboard at /hcgi/platform/_/.
//
// `website` is a hidden honeypot field for spam protection: the form leaves
// it empty, so any submission with a value is a bot and is rejected by the
// frontend before it ever reaches PocketBase.

migrate(
  (app) => {
    const collection = new Collection({
      type: "base",
      name: "masterclass_interest",
      listRule: null,
      viewRule: null,
      createRule: "",
      updateRule: null,
      deleteRule: null,
      fields: [
        { type: "text", name: "first_name", required: true, max: 100 },
        { type: "email", name: "email", required: true },
        {
          type: "select",
          name: "age_range",
          maxSelect: 1,
          values: ["40-44", "45-49", "50-54", "55-59", "prefer-not-to-say"],
        },
        {
          type: "select",
          name: "preferred_format",
          maxSelect: 1,
          values: ["in-person", "online", "either"],
        },
        { type: "text", name: "question", max: 2000 },
        { type: "bool", name: "marketing_consent" },
        { type: "text", name: "website", max: 200 },
        { type: "autodate", name: "created", onCreate: true },
        { type: "autodate", name: "updated", onCreate: true, onUpdate: true },
      ],
    });
    app.save(collection);
  },
  (app) => {
    const collection = app.findCollectionByNameOrId("masterclass_interest");
    app.delete(collection);
  },
);
