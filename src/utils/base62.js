/*### Incremental IDs + Base62 Encoding

- Incremental IDs are numbers that increase sequentially (1, 2, 3, ...).
- Each new URL gets a unique numeric ID.
- This ID is converted into a short string using Base62 encoding.
---
### Flow

1. Save URL → generate/get incremental ID  
2. Convert ID → `encodeBase62(id)`  
3. Store:
   - `shortId` = encoded string  
   - `shortUrl` = domain + shortId  
---
### Base62 Logic (Math)

- Use characters: `0–9, a–z, A–Z` (total = 62)
- Repeatedly:
  - remainder = `num % 62`
  - num = `Math.floor(num / 62)`
- Build string from right to left

---

### Examples with Calculations

#### ID = 10
- 10 % 62 = 10 → `"a"`
- Result: `"a"`

---

#### ID = 61
- 61 % 62 = 61 → `"Z"`
- Result: `"Z"`

---

#### ID = 62
- 62 % 62 = 0 → `"0"`
- 62 / 62 = 1  
- 1 % 62 = 1 → `"1"`
- Result: `"10"`

---

#### ID = 125
- 125 % 62 = 1 → `"1"`
- 125 / 62 = 2  
- 2 % 62 = 2 → `"2"`
- Result: `"21"`

---

### Final Mapping

1   → "1"  
10  → "a"  
61  → "Z"  
62  → "10"  
125 → "21"

---

### Key Idea

Incremental number → Base62 encoding → Short, unique URL*/

// Define all characters used for Base62 encoding (0–9, a–z, A–Z)
const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

//  a function to convert a number into a Base62 string
const encodeBase62 = (num) => {
  let str = ""; // Initialize an empty string to store the encoded result

  //repeat process until number is greater than 0
  while (num > 0) {
    // Get remainder when divided by 62 (gives index for Base62 character)
    // Add corresponding character to the front of the string
    str = chars[num % 62] + str;

    num = Math.floor(num / 62); //divide the number by 62 and remove devcimal part, this moves to the next digit in base62
  }

  return str || 0; //if input was 0, return 0, else return encoded string,
};

export default encodeBase62;
