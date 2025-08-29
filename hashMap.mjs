class hashMap {
  constructor(loadFactor = 0.75, capacity = 8) {
    this.capacity = capacity;
    this.loadFactor = loadFactor;
    this.count = 0;
    this.buckets = Array(this.capacity)
      .fill(null)
      .map(() => []);
  }

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
    }
    return hashCode % this.capacity;
  }

  set(key, value) {
    const index = this.hash(key);

    // optional out-of-bounds check
    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    const bucket = this.buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket[i][1] = value;
      }
    }
    bucket.push([key, value]);
    this.count++;
  }

  get(key) {
    const index = this.hash(key);

    // optional out-of-bounds check
    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    const bucket = this.buckets[index];

    for (let [savedKey, savedValue] of bucket) {
      if (savedKey === key) {
        return savedValue;
      }
    }
    return null;
  }

  has(key) {
    if (this.get(key) !== null) {
      return true;
    } else {
      return false;
    }
  }

  remove(key) {
    const index = this.hash(key);

    // optional out-of-bounds check
    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    const bucket = this.buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        this.count--;
        return true;
      }
    }
    return false;
  }

  length() {
    return this.count;
  }

  clear() {
    this.buckets = Array(this.capacity)
      .fill(null)
      .map(() => []);
    this.size = 0;
  }

  keys() {
    let newKeyArray = [];
    for (let bucket of this.buckets) {
      for (let [key] of bucket) {
        newKeyArray.push(key);
      }
    }
    return newKeyArray;
  }

  values() {
    let valuesArray = [];
    for (let bucket of this.buckets) {
      for (let [, value] of bucket) {
        valuesArray.push(value);
      }
    }
    return valuesArray;
  }

  entries() {
    let totalArray = [];
    for (let bucket of this.buckets) {
      for (let [key, value] of bucket) {
        totalArray.push([key, value]);
      }
    }
    return totalArray;
  }
}

export default hashMap;
