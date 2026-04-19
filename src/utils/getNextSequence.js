/*  ### Why use `name` in Counter (e.g., "url")?

Even though this project currently only needs one counter (for URLs), the `name` field is used to make the counter system **scalable and reusable**.

### Reason

- It allows maintaining **multiple independent counters** in the same collection.
- Each `name` acts as a separate counter key.

### Example

```js
{ name: "url", seq: 125 }
{ name: "user", seq: 42 }
{ name: "order", seq: 9001 }*/

// Import the Counter model (used to store and update sequence values)
import Counter from "../models/counter.model.js";

//function to get the next incremental sequence number
const getNextSequence = async (name) => {
  // Find a counter document with the given name and update it
  const counter = await Counter.findOneAndUpdate(
    { name }, // Search for a document with this name (e.g., "url")

    /*
    `new: true` and `upsert: true` in `findOneAndUpdate`
    These are options used in MongoDB (via Mongoose) to control how the update behaves.

    `new: true`
        - Returns the **updated document**
        - Instead of returning the old (pre-update) document
        Before update: { name: "url", seq: 1 }
        After $inc: { seq: 1 }:  { name: "url", seq: 2 }

        new: false (default) → returns { seq: 1 }
        new: true → returns { seq: 2 }

        upsert: true
            If no document is found → create one
            If document exists → update it

            Why both are used together
findOneAndUpdate(
  { name },
  { $inc: { seq: 1 } },
  { new: true, upsert: true }
)
upsert: true → ensures counter always exists
new: true → gives the latest incremented value
    */
    { $inc: { seq: 1 } }, // Increment the 'seq' field by 1
    {
      new: true, // Return the updated document after increment
      upsert: true, // If no document exists, create one
    },
  );
  // Return the updated sequence value
  return counter.seq;
};

export default getNextSequence;
