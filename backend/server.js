import express from 'express' 

import 'dotenv/config'
import { clerkMiddleware, getAuth } from '@clerk/express'
import { connectDB } from './config/db.js';
import path from 'path';
import invoiceRouter from './routes/invoiceRouter.js';
import businessProfileRouter from './routes/businessProfileRouter.js';
import aiInvoiceRouter from './routes/aiInvoiceRouter.js';




const app = express();
const port = process.env.PORT || 4000;

app.get('/healthz', (_, res) => res.send('ok'));
app.use('/api', clerkMiddleware(), (req, res, next) => {
  if (!getAuth(req).userId) return res.sendStatus(401);
  next();
});
app.use(express.json({ limit: '20mb'}));
app.use(express.urlencoded({ extended: true, limit: '20mb'}));

await connectDB();
app.use('/api/invoices', invoiceRouter);
app.use('/api/businessProfile', businessProfileRouter)
app.use('/api/ai', aiInvoiceRouter);


app.use('/api', (_, res) => res.sendStatus(404));
const dist = path.resolve(import.meta.dirname, '../frontend/dist');
app.use(express.static(dist));
app.get('/{*path}', (_, res) => res.sendFile(path.join(dist, 'index.html')));
app.listen(port);
