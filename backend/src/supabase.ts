import { createClient } from '@supabase/supabase-js'

require('dotenv').config()

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SERVICE_ROLE!)

// Test connection
async function testConnection() {
    const { data, error } = await supabase.from('realms').select('count').single()
    if (error) {
        console.error('Database connection error:', error)
    } else {
        console.log('Database connected successfully')
    }
}

testConnection()

export { supabase }
