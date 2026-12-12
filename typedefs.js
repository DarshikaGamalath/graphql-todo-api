
export const typeDefs = `

    enum TodoState {
        todo
        doing
        done
    }

    type Todo {
        id: ID!
        title: String!
        description: String
        state: TodoState!
        dueDate: String
        createdAt: String
        updatedAt: String
    }

    input TodoInput {
        title: String!
        description: String
        state: TodoState
        dueDate: String
    }

    input UpdateTodoInput {
        title: String
        description: String
        state: TodoState
        dueDate: String
    }

    type Query {
        getAllTodos(state: TodoState): [Todo!]!
        getTodoById(id: ID!): Todo
    }

    type Mutation {
        addTodo(newTodo: TodoInput!): Todo!
        updateTodo(id: ID!, updatedTodo: UpdateTodoInput!): Todo
        deleteTodo(id: ID!): Boolean!
    }

`
