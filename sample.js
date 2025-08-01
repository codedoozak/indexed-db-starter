const request = indexedDB.open("myDB", 2);

request.onupgradeneeded = (event) => {
  const db = event.target.result;
  console.log("Upgrade needed to version", db.version);

  if (!db.objectStoreNames.contains("users")) {
    db.createObjectStore("users", { keyPath: "id" });
  }
};

request.onsuccess = (event) => {
  const db = event.target.result;
  console.log("Database opened successfully:", db.name);
};

request.onerror = (event) => {
  console.error("Database error:", event.target.error);
};

request.onblocked = () => {
  console.warn("Database upgrade blocked! Close other tabs or connections.");
};
