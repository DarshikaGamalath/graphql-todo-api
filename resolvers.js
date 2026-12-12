import {
    getAllTodos,
    getTodoById,
    addTodo,
    updateTodo,
    deleteTodo
} from './databases/todosdb.js'

export const resolvers = {
    Query: {
        getAllTodos: async (parent, args) => {
            return await getAllTodos(args.state)
        },

        getTodoById: async (parent, args) => {
            return await getTodoById(args.id)
        }
    },

    Mutation: {
        addTodo: async (parent, args) => {
            return await addTodo(args.newTodo)
        },

        updateTodo: async (parent, args) => {
            return await updateTodo(args.id, args.updatedTodo)
        },

        deleteTodo: async (parent, args) => {
            return await deleteTodo(args.id)
        }
    }
}