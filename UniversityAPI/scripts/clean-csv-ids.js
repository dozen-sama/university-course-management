// lab 8 nemelt 5: CSV import hiihed id n "12" shig string bolj orj boldog.
// ene script id-g Number bolgono. id string bol API-giin Student.findOne({ id: 12 }) olohgui.
// hereglee: node scripts/clean-csv-ids.js                  (students collection)
//           node scripts/clean-csv-ids.js students_csv_test (uur collection)
require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');

const collectionName = process.argv[2] || 'students';

// id-giin turul bolgonoor heden document baigaag toolno. jishee n [{ _id: 'int', count: 7 }]
function countTypes(collection) {
    return collection.aggregate([
        { $group: { _id: { $type: '$id' }, count: { $sum: 1 } } }
    ]).toArray();
}

async function main() {
    await mongoose.connect(process.env.MONGODB_URI);
    const collection = mongoose.connection.db.collection(collectionName);

    console.log(`Collection: ${collectionName}`);
    console.log('Umnu (id-giin turul):', await countTypes(collection));

    // zuvhun toon tsifr aguulsan string-iig hurvuulne ("12" -> 12). "abc" shig utgiig hondohgui
    const numericString = { id: { $type: 'string', $regex: /^\s*\d+\s*$/ } };
    const result = await collection.updateMany(numericString, [
        { $set: { id: { $toInt: { $trim: { input: '$id' } } } } } // $trim: hooson zaig arilgaad too bolgono
    ]);
    console.log(`Hurvuulsen: ${result.modifiedCount} document`);

    // too bolgoj chadaagui string-uudiig haruulna (gararaa zasah heregtei)
    const bad = await collection.find({ id: { $type: 'string' } }, { projection: { _id: 0, id: 1, code: 1 } }).toArray();
    if (bad.length > 0) console.log('Too bish id (gararaa zasna):', bad);

    console.log('Daraa (id-giin turul):', await countTypes(collection));
    await mongoose.disconnect();
}

main().catch((err) => {
    console.error(err.message);
    process.exit(1);
});
