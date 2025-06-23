import { MongoClient } from "mongodb";

// Set up the mongodb database
const dbm = new MongoClient("mongodb://localhost:27017");
await dbm.connect();
console.log("Connected successfully to the mongodb server");

const db = dbm.db("statusphere");
const collection = db.collection("postal-us");

const result = collection.find(
    {
       loc:
          {
             $geoWithin:
                {
                   $centerSphere:
                      [
                         [ -69.483895, 44.189419 ] ,
                         100 / 3963.2
                      ]
                }
          }
    },
    {
       projection: { _id: 1 }
    }
)

 console.log(await result.toArray());

 // returns all zip codes within 100 miles of Jefferson, ME

