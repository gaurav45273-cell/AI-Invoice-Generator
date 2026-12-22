import express from "express";
import { createInvoice, deleteInvoice, getInvoiceById, getInvoices, updateInvoice } from "../controllers/invoiceController.js";


const invoiceRouter = express.Router();


invoiceRouter.get("/", getInvoices);
invoiceRouter.get("/:id", getInvoiceById);
invoiceRouter.post("/", createInvoice);
invoiceRouter.put("/:id", updateInvoice);
invoiceRouter.delete("/:id", deleteInvoice);

export default invoiceRouter;


