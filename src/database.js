import fs from "fs/promises";

const databasePath = new URL("db.json", import.meta.url);

export class Database {
  #database = [];
  constructor() {
    fs.readFile(databasePath, "utf8")
      .then((data) => {
        this.#database = JSON.parse(data);
      })
      .catch(() => {
        this.#persist();
      });
  }
  #persist() {
    fs.writeFile(databasePath, JSON.stringify(this.#database));
  }

  select(search) {
    let data = this.#database ?? [];
    if (search) {
      data = data.filter((row) => {
        return Object.entries(search).some(([key, value]) => {
          console.log(key, value);
          return row[key].toLowerCase().includes(value.toLowerCase());
        });
      });
    }
    return data;
  }

  findOneWithIndex(id) {
    const index = this.#database.findIndex((row) => row.id === id);

    const task = index !== -1 ? this.#database[index] : null;
    return { task, index };
  }

  insert(data) {
    if (Array.isArray(this.#database)) {
      this.#database.push(data);
    } else {
      this.#database = [data];
    }
    this.#persist();
    return data;
  }

  delete(rowIndex) {
    this.#database.splice(rowIndex, 1);
    this.#persist();
  }

  update(rowIndex, data) {
    this.#database[rowIndex] = { id, ...data };
    this.#persist();
  }

  path(rowIndex, completed_at) {
    this.#database[rowIndex].completed_at = completed_at;
    this.#persist();
  }
}
