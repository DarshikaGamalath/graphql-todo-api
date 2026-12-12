export const typeDefs = `

    type Todo {
        id: ID!
        title: String!
        description: String
        state: String!
        dueDate: String
        createdAt: String
        updatedAt: String
    }

    input TodoInput {
        title: String!
        description: String
        state: String
        dueDate: String
    }

    type Query {
        getAllTodos(state: String): [Todo!]!
        getTodoById(id: ID!): Todo
    }

    type Mutation {
        addTodo(newTodo: TodoInput!): Todo!
        updateTodo(id: ID!, updatedTodo: TodoInput!): Todo
        deleteTodo(id: ID!): Boolean!
    }

`