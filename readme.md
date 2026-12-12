# GraphQL Todo API

## 1. Project Description

This project is a Todo API developed using GraphQL, Apollo Server 5, Node.js and MariaDB.

The purpose of this project is to implement the same Todo operations that I previously developed in my REST API assignments, but using GraphQL.

The API allows users to create, read, update and delete Todo items stored in a MariaDB database.

## 2. Technologies Used

- Node.js – JavaScript runtime environment.
- GraphQL – Used to define the API queries, mutations and data types.
- Apollo Server 5 – Used to create and run the GraphQL server.
- MariaDB – Database used to store Todo items.
- mariadb – Node.js package used to connect to the MariaDB database.
- dotenv – Used to load database configuration from the `.env` file.
- uuid – Used to generate unique IDs for Todo items.

## 3. Project Structure

```text
graphql-todo-api/
│
├── databases/
│   ├── mariadb.js
│   └── todosdb.js
│
├── app.js
├── config.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── readme.md
├── resolvers.js
└── typedefs.js
```

### Main files and their purposes

**app.js**

This is the main application file. It creates the Apollo Server, connects the schema and resolvers, and starts the server on port 4000.

**typedefs.js**

This file contains the GraphQL schema. It defines the Todo object, input types, queries, mutations and the TodoState enum.

**resolvers.js**

This file contains the resolver functions. Resolvers connect GraphQL queries and mutations to the corresponding database functions.

**config.js**

This file loads environment variables from the `.env` file using dotenv.

**databases/mariadb.js**

This file creates a MariaDB connection pool using the database configuration.

**databases/todosdb.js**

This file contains the database operations. It uses SQL queries to retrieve, insert, update and delete Todo records.

**.env**

This file stores the database connection configuration and environment variables.

**.gitignore**

This file excludes the `node_modules` folder from Git.

## 4. Understanding the GraphQL Implementation

### 4.1 GraphQL Schema

The GraphQL schema is defined in `typedefs.js`.

The schema describes the data available through the API and the operations that clients can perform.

The `Todo` type describes the structure of a Todo item. It contains:

- id
- title
- description
- state
- dueDate
- createdAt
- updatedAt

The `TodoState` enum restricts the state values to:

- todo
- doing
- done

The schema contains two input types:

- `TodoInput` – Used when creating a new Todo item. The title is required.
- `UpdateTodoInput` – Used when updating an existing Todo item. All fields are optional, allowing clients to update only the fields they provide.

The schema contains two main operation types:

**Query**

Queries are used to retrieve information from the database.

The implemented queries are:

- `getAllTodos` – Retrieves all Todo items. It can also filter Todo items by state.
- `getTodoById` – Retrieves one Todo item using its ID.

**Mutation**

Mutations are used to change data in the database.

The implemented mutations are:

- `addTodo` – Creates a new Todo item.
- `updateTodo` – Updates an existing Todo item. It supports partial updates.
- `deleteTodo` – Deletes a Todo item using its ID.

### 4.2 Resolvers

Resolvers are defined in `resolvers.js`.

A resolver is a function that tells GraphQL how to get or change the requested data.

The Query resolvers call the database functions to retrieve Todo records.

The Mutation resolvers call the database functions to create, update or delete Todo records.

For example, when a client requests `getAllTodos`, the resolver calls the `getAllTodos()` function from `todosdb.js`.

This connects the GraphQL schema with the database operations.

### 4.3 Database Operations

The database operations are implemented in `databases/todosdb.js`.

The application uses MariaDB to store the Todo items in the existing `todoitems` table.

The database functions use SQL statements:

- `SELECT` – Retrieves Todo records.
- `INSERT` – Adds a new Todo record.
- `UPDATE` – Changes an existing Todo record.
- `DELETE` – Removes a Todo record.

A database connection is obtained from the connection pool before executing a query.

The SQL queries use parameters (`?`) to pass values safely into the queries.

The connection is released in the `finally` block after the database operation.

### 4.4 How the Main Parts Work Together

The main parts of the application work together as follows:

1. A client sends a GraphQL query or mutation.
2. Apollo Server receives the request.
3. GraphQL checks the request against the schema.
4. The corresponding resolver is executed.
5. The resolver calls the required database function.
6. The database function executes an SQL query in MariaDB.
7. The result is returned through the resolver to the client.

## 5. GraphQL API Operations and Examples

The GraphQL server runs at:

`http://localhost:4000/`

### 5.1 Get All Todos

```graphql
query {
  getAllTodos {
    id
    title
    description
    state
  }
}
```

### 5.2 Filter Todos by State

```graphql
query {
  getAllTodos(state: todo) {
    id
    title
    state
  }
}
```

Available states:

- todo
- doing
- done

### 5.3 Get One Todo by ID

```graphql
query {
  getTodoById(id: "YOUR_TODO_ID") {
    id
    title
    description
    state
    dueDate
    createdAt
    updatedAt
  }
}
```

### 5.4 Add a Todo

```graphql
mutation {
  addTodo(newTodo: {
    title: "Learn GraphQL"
    description: "Practise GraphQL queries"
    state: todo
    dueDate: "2026-12-20 12:00:00"
  }) {
    id
    title
    description
    state
    dueDate
    createdAt
    updatedAt
  }
}
```

### 5.5 Update a Todo

The update mutation supports both full and partial updates.

Example of updating multiple fields:

```graphql
mutation {
  updateTodo(
    id: "YOUR_TODO_ID"
    updatedTodo: {
      title: "Updated Todo"
      description: "Updated description"
      state: doing
      dueDate: "2026-12-22 12:00:00"
    }
  ) {
    id
    title
    description
    state
    dueDate
    updatedAt
  }
}
```

Example of updating only the state:

```graphql
mutation {
  updateTodo(
    id: "YOUR_TODO_ID"
    updatedTodo: {
      state: doing
    }
  ) {
    id
    title
    description
    state
    updatedAt
  }
}
```

When only one field is provided, the other fields remain unchanged.

### 5.6 Delete a Todo

```graphql
mutation {
  deleteTodo(id: "YOUR_TODO_ID")
}
```

The mutation returns `true` when the Todo item is successfully deleted and `false` when the specified ID does not exist.

## 6. Running the Project

### Step 1: Install dependencies

```bash
npm install
```

### Step 2: Configure environment variables

The `.env` file is located in the project root and contains the database connection configuration.

Required database variables:

```env
DB_HOST=your_database_host
DB_USER=your_database_username
DB_PASSWORD=your_database_password
DB_NAME=RestApi
```

Use the actual database credentials provided for the assignment.

### Step 3: Start the server

```bash
node app.js
```

### Step 4: Open Apollo Sandbox

Open the following address in a browser:

`http://localhost:4000/`

You can execute GraphQL queries and mutations using Apollo Sandbox.

## 7. Testing

The following operations were tested using Apollo Sandbox:

| Operation | Result |
|---|---|
| Get all Todo items | Passed |
| Filter Todo items by state | Passed |
| Get one Todo by ID | Passed |
| Add a new Todo | Passed |
| Update an existing Todo | Passed |
| Partial update of a Todo | Passed |
| Reject invalid state values | Passed |
| Delete a Todo | Passed |

The tests confirmed that the GraphQL operations successfully interact with the MariaDB database.

## 8. What I Learned

Through this project, I learned how to develop a GraphQL API using Apollo Server 5 and MariaDB.

I learned that:

- A GraphQL schema defines the available data types, queries and mutations.
- Queries are used to retrieve data.
- Mutations are used to create, update and delete data.
- Enums restrict input values to a predefined set of values.
- Resolvers connect GraphQL operations to JavaScript functions.
- Database functions execute SQL queries to interact with MariaDB.
- Partial updates allow clients to modify only the fields they provide.
- Apollo Server receives GraphQL requests and returns the results.

I also learned how the schema, resolvers and database operations work together to create a complete GraphQL API.