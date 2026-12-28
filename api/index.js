import { getRequestListener } from '@hono/node-server'
import app from '../dist/index.js'

const handler = getRequestListener(app.fetch)

export default handler
