# Azure Cosmos DB (NoSQL) - Project Guide & Cheat Sheet

> **Context:** This guide is tailored to your current project (`todo-app`). All examples below are taken directly from or based on your `todoController.js` and `cosmos.js`.

---

## 1. Project Configuration

Your app connects to Cosmos DB in `backend/src/database/cosmos.js`.

- **Database Name:** Defined in your environment variables/config.
- **Container Name:** Defined in config.
- **Partition Key:** `todos` (Hardcoded in `todoController.js`).
  - _Note: In your current app, every single item has the same partition key value "todos". This essentially treats the container like a single bucket._

---

## 2. Active Patterns in Your Code

Your application uses the **@azure/cosmos** JavaScript SDK. Here is every operation currently in use:

### ➤ 1. Health Check (Get Database Info)

**Where:** `cosmos.js` -> `healthCheck()`
**Usage:** exact, lightweight check to see if we can talk to the DB.

```javascript
// Checks if the database resource is readable
await database.read();
```

### ➤ 2. Get All Todos (Query)

**Where:** `todoController.js` -> `getAll()`
**Pattern:** SQL Query with Parameters.

```javascript
const querySpec = {
  // Query: Selects all items in the 'todos' partition, ordered by date
  query:
    'SELECT * FROM c WHERE c.partitionKey = @partitionKey ORDER BY c.createdAt DESC',
  parameters: [{ name: '@partitionKey', value: 'todos' }],
};

// Execution: .query(spec).fetchAll() retrieves all matching results
const { resources: todos } = await container.items.query(querySpec).fetchAll();
```

### ➤ 3. Create a Todo (Create)

**Where:** `todoController.js` -> `create()`
**Pattern:** `items.create(object)`

```javascript
const newTodo = {
  id: uuidv4(),
  partitionKey: 'todos', // REQUIRED: Must match the partition key of the container
  title,
  description,
  completed,
  createdAt: new Date().toISOString(),
};

// Execution: Creates the item. Throws error if ID already exists.
const { resource: todo } = await container.items.create(newTodo);
```

### ➤ 4. Get Single Todo (Point Read)

**Where:** `todoController.js` -> `getById()`
**Pattern:** `item(id, pk).read()`
**Efficiency:** **High** (1 RU cost usually).

```javascript
// Execution: Directly accesses the item by ID and Partition Key.
// Note: You CANNOT read an item without the partition key.
const { resource: todo } = await container.item(id, 'todos').read();
```

### ➤ 5. Update Todo (Replace)

**Where:** `todoController.js` -> `update()`
**Pattern:** Read -> Modify -> Replace.

```javascript
// 1. Fetch existing item
const { resource: existingTodo } = await container.item(id, 'todos').read();

// 2. Merge changes (Application logic)
const updatedTodo = {
  ...existingTodo,
  title: title !== undefined ? title : existingTodo.title,
  // ... other fields
};

// 3. Replace the entire document in the DB
const { resource: todo } = await container
  .item(id, 'todos')
  .replace(updatedTodo);
```

### ➤ 6. Delete Todo (Delete)

**Where:** `todoController.js` -> `delete()`
**Pattern:** `item(id, pk).delete()`

```javascript
// Execution: Deletes the item. Returns 204 No Content on success.
await container.item(id, 'todos').delete();
```

---

## 3. Key Takeaways for your App

1.  **Partition Key `todos`:** Since you use a static string `'todos'` as your partition key for everything, all your data lives on one physical partition. This is fine for this app, but if you scaled to 1,000,000 users, you would want to change this to something unique per user (like `userId`).
2.  **`createdAt` sorting:** You are sorting by `createdAt` in your query. For this to stay fast as data grows, you should check that your Cosmos DB indexing policy includes `createdAt`. (By default, Cosmos DB indexes everything, so you are likely good!)

### 📝 My Notes

<!-- Active notes area -->

-
-
