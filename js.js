const request = indexedDB.open("myDB", 1);

request.onupgradeneeded = (event) => {
  const db = request.result;
  const store = db.createObjectStore("users", { keyPath: "id" });
  store.createIndex("by_name", "name");
};

request.onsuccess = () => {
  const db = request.result;
  const tx = db.transaction("users", "readwrite");
  const store = tx.objectStore("users");

  store.put({ id: 1, name: "Mehran", role: "dev" });

  tx.oncomplete = () => db.close();
};
