async function queueRequest(req) {
  const db = await openDB("sync", 1, {
    upgrade(db) { db.createObjectStore("requests", { autoIncrement: true }); }
  });
  await db.add("requests", { url: req.url, method: req.method });
}
