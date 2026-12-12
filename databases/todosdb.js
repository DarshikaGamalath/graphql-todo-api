
import { pool } from './mariadb.js'
import { v4 as uuidv4 } from 'uuid'


// Get all todos, optionally filtered by state
export const getAllTodos = async (state) => {
    let conn

    try {
        conn = await pool.getConnection()

        let query = 'SELECT id, title, description, state, dueDate, createdAt, updatedAt FROM todoitems'
        let params = []

        if (state) {
            query += ' WHERE state = ?'
            params.push(state)
        }

        const rows = await conn.query(query, params)

        return rows

    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}


// Get one todo by ID
export const getTodoById = async (id) => {
    let conn

    try {
        conn = await pool.getConnection()

        const rows = await conn.query(
            'SELECT id, title, description, state, dueDate, createdAt, updatedAt FROM todoitems WHERE id = ?',
            [id]
        )

        return rows.length > 0 ? rows[0] : null

    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}


// Create a new todo
export const addTodo = async (newTodo) => {
    let conn

    try {
        conn = await pool.getConnection()

        const newId = uuidv4()

        const result = await conn.query(
            `INSERT INTO todoitems
            (id, title, description, state, dueDate, createdAt, updatedAt)
            VALUES (?, ?, ?, ?, ?, NOW(), NOW())`,
            [
                newId,
                newTodo.title,
                newTodo.description || null,
                newTodo.state || 'todo',
                newTodo.dueDate || null
            ]
        )

        if (result.affectedRows !== 1) {
            throw new Error('Todo insertion failed')
        }

        await conn.commit()

        // Get the newly created todo from the database
        const rows = await conn.query(
            `SELECT id, title, description, state, dueDate, createdAt, updatedAt
             FROM todoitems
             WHERE id = ?`,
            [newId]
        )

        return rows[0] || null

    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}



// Update an existing todo
export const updateTodo = async (id, updatedTodo) => {
    let conn

    try {
        conn = await pool.getConnection()

        const fields = []
        const values = []

        if (updatedTodo.title !== undefined) {
            fields.push('title = ?')
            values.push(updatedTodo.title)
        }

        if (updatedTodo.description !== undefined) {
            fields.push('description = ?')
            values.push(updatedTodo.description)
        }

        if (updatedTodo.state !== undefined) {
            fields.push('state = ?')
            values.push(updatedTodo.state)
        }

        if (updatedTodo.dueDate !== undefined) {
            fields.push('dueDate = ?')
            values.push(updatedTodo.dueDate)
        }

        if (fields.length === 0) {
            return await getTodoById(id)
        }

        fields.push('updatedAt = NOW()')
        values.push(id)

        const query = `
            UPDATE todoitems
            SET ${fields.join(', ')}
            WHERE id = ?
        `

        await conn.query(query, values)

        const rows = await conn.query(
            'SELECT id, title, description, state, dueDate, createdAt, updatedAt FROM todoitems WHERE id = ?',
            [id]
        )

        return rows.length > 0 ? rows[0] : null

    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}



// Delete a todo
export const deleteTodo = async (id) => {
    let conn

    try {
        conn = await pool.getConnection()

        const result = await conn.query(
            'DELETE FROM todoitems WHERE id = ?',
            [id]
        )

        return result.affectedRows === 1

    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}
