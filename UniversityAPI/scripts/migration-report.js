// lab 8 nemelt 6: JSON ehh ugugdul bolon mongodb ugugdliin zuruug haruulna.
// resource bolgond: too, json-d baigaad mongodb-d baihgui id, mongodb-d nemegdsen id, utga n uur talbaruud.
// hereglee: node scripts/migration-report.js   -> terminald hevlene, reports/lab08-migration-report.md-d bichne
require('dotenv').config({ quiet: true });
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

// lab 8 nemelt 1-iin model-uudiig ashiglana
const resources = [
    { name: 'students', model: require('../models/Student') },
    { name: 'courses', model: require('../models/Course') },
    { name: 'teachers', model: require('../models/Teacher') },
    { name: 'departments', model: require('../models/Department') },
];

// mongodb nemj ugdug talbaruud. ehh json-d baihgui tul haritsuulahgui
const SKIP_FIELDS = ['_id', '__v', 'createdAt', 'updatedAt'];

function readJson(name) {
    const file = path.join(__dirname, '..', 'data', `${name}.json`);
    return JSON.parse(fs.readFileSync(file, 'utf8'));
}

// neg id-tai json bolon mongodb document-iin yalgaatai talbaruudiig olno
function diffFields(jsonDoc, mongoDoc) {
    const fields = new Set([...Object.keys(jsonDoc), ...Object.keys(mongoDoc)]);
    const diffs = [];
    for (const f of fields) {
        if (SKIP_FIELDS.includes(f)) continue;
        const a = jsonDoc[f] ?? null;
        const b = mongoDoc[f] ?? null;
        if (JSON.stringify(a) !== JSON.stringify(b)) diffs.push({ field: f, json: a, mongo: b });
    }
    return diffs;
}

async function compare({ name, model }) {
    const jsonDocs = readJson(name);
    const mongoDocs = await model.find().lean(); // lean: engiin js object bolgono
    const jsonById = new Map(jsonDocs.map((d) => [d.id, d]));
    const mongoById = new Map(mongoDocs.map((d) => [d.id, d]));

    const onlyJson = [...jsonById.keys()].filter((id) => !mongoById.has(id)); // migration-d dutuu
    const onlyMongo = [...mongoById.keys()].filter((id) => !jsonById.has(id)); // import/API-aar nemegdsen
    const changed = [];
    for (const [id, doc] of jsonById) {
        if (!mongoById.has(id)) continue;
        const diffs = diffFields(doc, mongoById.get(id));
        if (diffs.length > 0) changed.push({ id, diffs });
    }
    // id-giin turul too bish bol (CSV-ees string orson) nemelt 5-iin script-eer tsevrlene
    const badIdType = mongoDocs.filter((d) => typeof d.id !== 'number').map((d) => d.id);

    return { name, jsonCount: jsonDocs.length, mongoCount: mongoDocs.length, onlyJson, onlyMongo, changed, badIdType };
}

function toMarkdown(results) {
    const lines = [
        '# Lab 8: Migration report',
        '',
        `Ognoo: ${new Date().toISOString()}`,
        '',
        'Ehh ugugdul: `UniversityAPI/data/*.json`. MongoDB: `university_course_management`.',
        '',
        '| Collection | JSON too | MongoDB too | Zuvhun JSON-d | Zuvhun MongoDB-d | Utga zurusun | id turul buruu |',
        '|---|---|---|---|---|---|---|',
    ];
    for (const r of results) {
        lines.push(`| ${r.name} | ${r.jsonCount} | ${r.mongoCount} | ${r.onlyJson.join(', ') || '-'} | ${r.onlyMongo.join(', ') || '-'} | ${r.changed.map((c) => c.id).join(', ') || '-'} | ${r.badIdType.join(', ') || '-'} |`);
    }
    for (const r of results) {
        if (r.changed.length === 0) continue;
        lines.push('', `## ${r.name}: utga zurusun talbaruud`, '', '| id | Talbar | JSON | MongoDB |', '|---|---|---|---|');
        for (const c of r.changed) {
            for (const d of c.diffs) lines.push(`| ${c.id} | ${d.field} | ${JSON.stringify(d.json)} | ${JSON.stringify(d.mongo)} |`);
        }
    }
    return lines.join('\n') + '\n';
}

async function main() {
    await mongoose.connect(process.env.MONGODB_URI);
    const results = [];
    for (const r of resources) results.push(await compare(r));
    await mongoose.disconnect();

    // terminald tovch husnegt
    console.table(results.map((r) => ({
        collection: r.name,
        json: r.jsonCount,
        mongodb: r.mongoCount,
        onlyJson: r.onlyJson.join(',') || '-',
        onlyMongo: r.onlyMongo.join(',') || '-',
        changed: r.changed.map((c) => c.id).join(',') || '-',
    })));

    const out = path.join(__dirname, '..', '..', 'reports', 'lab08-migration-report.md');
    fs.writeFileSync(out, toMarkdown(results));
    console.log(`Delgerengui: ${path.relative(process.cwd(), out)}`);
}

main().catch((err) => {
    console.error(err.message);
    process.exit(1);
});
