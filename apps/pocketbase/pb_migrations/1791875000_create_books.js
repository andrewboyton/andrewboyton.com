/// <reference path="../pb_data/types.d.ts" />

// Recommended Reading collection.
//
// A public, read-only (admin-managed) library of books Andrew recommends to
// therapy, counselling and coaching clients. The owner adds, edits, reorders
// (via `sort_order`) and removes books through the PocketBase admin dashboard
// at /hcgi/platform/_/ — no code required.
//
// `cover_url` and `amazon_url` are left empty by default so the owner can paste
// the exact cover image and Amazon UK product/affiliate link themselves; the
// page renders clear placeholders until they do.

migrate((app) => {
    const collection = new Collection({
        type: "base",
        name: "books",
        listRule: "",   // public read
        viewRule: "",   // public read
        createRule: null,
        updateRule: null,
        deleteRule: null,
        fields: [
            { type: "text", name: "title", required: true, max: 300 },
            { type: "text", name: "author", required: true, max: 300 },
            {
                type: "select",
                name: "topics",
                maxSelect: 11,
                values: [
                    "Therapy",
                    "Marriage & Couples",
                    "Relationships",
                    "Personal Growth",
                    "Transactional Analysis",
                    "Attachment",
                    "Anxiety",
                    "Trauma",
                    "Divorce & Co-parenting",
                    "Neurodiversity",
                    "Leadership",
                ],
            },
            { type: "url", name: "cover_url" },
            { type: "url", name: "amazon_url" },
            { type: "text", name: "why", max: 2000 },
            { type: "text", name: "best_for", max: 300 },
            { type: "bool", name: "featured" },
            { type: "number", name: "sort_order", onlyInt: true },
            { type: "autodate", name: "created", onCreate: true },
            { type: "autodate", name: "updated", onCreate: true, onUpdate: true },
        ],
    });
    app.save(collection);

    // Starter books. The "why" text is a clearly marked placeholder Andrew will
    // replace himself through the admin dashboard.
    const seeds = [
        {
            title: "Games People Play",
            author: "Eric Berne",
            topics: ["Transactional Analysis"],
            why: "[Andrew will add his personal recommendation here. This is a placeholder — edit the 'why' field in this book record to replace it.]",
            best_for: "Understanding the social games people play",
            featured: true,
            sort_order: 1,
        },
        {
            title: "TA Today",
            author: "Ian Stewart & Vann Joines",
            topics: ["Transactional Analysis"],
            why: "[Andrew will add his personal recommendation here. This is a placeholder — edit the 'why' field in this book record to replace it.]",
            best_for: "A clear introduction to Transactional Analysis",
            featured: false,
            sort_order: 2,
        },
        {
            title: "The Seven Principles for Making Marriage Work",
            author: "John Gottman",
            topics: ["Marriage & Couples"],
            why: "[Andrew will add his personal recommendation here. This is a placeholder — edit the 'why' field in this book record to replace it.]",
            best_for: "Couples who want to strengthen their friendship and repair conflict",
            featured: true,
            sort_order: 3,
        },
        {
            title: "Attached",
            author: "Amir Levine & Rachel Heller",
            topics: ["Attachment", "Relationships"],
            why: "[Andrew will add his personal recommendation here. This is a placeholder — edit the 'why' field in this book record to replace it.]",
            best_for: "Understanding anxious and avoidant attachment styles",
            featured: false,
            sort_order: 4,
        },
        {
            title: "Hold Me Tight",
            author: "Sue Johnson",
            topics: ["Marriage & Couples", "Attachment"],
            why: "[Andrew will add his personal recommendation here. This is a placeholder — edit the 'why' field in this book record to replace it.]",
            best_for: "Couples caught in negative emotional cycles",
            featured: false,
            sort_order: 5,
        },
        {
            title: "Maybe You Should Talk to Someone",
            author: "Lori Gottlieb",
            topics: ["Therapy"],
            why: "[Andrew will add his personal recommendation here. This is a placeholder — edit the 'why' field in this book record to replace it.]",
            best_for: "Anyone curious about what really happens in therapy",
            featured: false,
            sort_order: 6,
        },
        {
            title: "The Body Keeps the Score",
            author: "Bessel van der Kolk",
            topics: ["Trauma", "Therapy"],
            why: "[Andrew will add his personal recommendation here. This is a placeholder — edit the 'why' field in this book record to replace it.]",
            best_for: "Making sense of how trauma is held in the body",
            featured: true,
            sort_order: 7,
        },
        {
            title: "Man's Search for Meaning",
            author: "Viktor Frankl",
            topics: ["Personal Growth"],
            why: "[Andrew will add his personal recommendation here. This is a placeholder — edit the 'why' field in this book record to replace it.]",
            best_for: "Finding meaning and purpose in difficult circumstances",
            featured: false,
            sort_order: 8,
        },
    ];

    for (const data of seeds) {
        const r = new Record(collection);
        r.load(data);
        app.save(r);
    }
}, (app) => {
    const collection = app.findCollectionByNameOrId("books");
    app.delete(collection);
});
