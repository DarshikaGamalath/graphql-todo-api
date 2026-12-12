
import {
    getAllTodos,
    getTodoById,
    addTodo,
    updateTodo,
    deleteTodo
} from './databases/todosdb.js'

// Validate due date format
const isValidDueDate = (dueDate) => {
    if (dueDate === undefined || dueDate === null) {
        return true
    }

    if (typeof dueDate !== 'string') {
        return false
    }

    const datePattern = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/

    const match = dueDate.match(datePattern)

    if (!match) {
        return false
    }

    const year = Number(match[1])
    const month = Number(match[2])
    const day = Number(match[3])
    const hour = Number(match[4])
    const minute = Number(match[5])
    const second = Number(match[6])

    const date = new Date(Date.UTC(year, month - 1, day))

    return year >= 1000 &&
        date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day &&
        hour >= 0 && hour <= 23 &&
        minute >= 0 && minute <= 59 &&
        second >= 0 && second <= 59
}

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

            if (!args.newTodo.title.trim()) {
                throw new Error('Todo title cannot be empty')
            }

            if (!isValidDueDate(args.newTodo.dueDate)) {
                throw new Error('Invalid due date. Use YYYY-MM-DD HH:mm:ss format')
            }

            return await addTodo(args.newTodo)
        },

        updateTodo: async (parent, args) => {

            if (args.updatedTodo.title === null) {
                throw new Error('Todo title cannot be null')
            }

            if (args.updatedTodo.title !== undefined &&
                !args.updatedTodo.title.trim()) {
                throw new Error('Todo title cannot be empty')
            }

            if (!isValidDueDate(args.updatedTodo.dueDate)) {
                throw new Error('Invalid due date. Use YYYY-MM-DD HH:mm:ss format')
            }

            return await updateTodo(args.id, args.updatedTodo)
        },

        deleteTodo: async (parent, args) => {
            return await deleteTodo(args.id)
        }
    }
}
