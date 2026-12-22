AI Invoice Generator
Turn a plain-language description of a job into an editable invoice with Google Gemini, or enter each item manually. Save your business details once, track payment status, and print the finished invoice or save it as a PDF.
Try an example
After setting up the app, sign in and open Business Profile. Add your business details, default tax rate, and optional logo, stamp, or signature. Start a new invoice and try this prompt with fictional data.
> Bill Cedar Studio for one logo design at ₹5,000 and two hours of revisions at ₹750 per hour. Apply 18% tax.
Check the draft against these expected amounts before saving.
Item	Quantity	Rate	Amount
Logo design	1	₹5,000	₹5,000
Revisions	2	₹750	₹1,500
Subtotal			₹6,500
Tax (18%)			₹1,170
Total			₹7,670
Review the client details, dates, quantities, and tax rate. Save the invoice, open its preview, and select Print / Save as PDF. Choose Save as PDF in the browser’s print dialog to keep a copy.
Use the dashboard to review billing activity and the invoice list to filter by Paid, Unpaid, or Overdue.
> [!NOTE]
> The backend sends the text you enter for AI generation to Google Gemini. Use the manual form for details you want to keep out of AI prompts.
Local setup
Use Node.js 24 with npm, a running MongoDB instance or Atlas cluster, a Clerk application, and a Gemini API key.
1. Open the project
If you downloaded a ZIP, extract it and open a terminal in the folder containing `frontend` and `backend`. To clone the repository instead, run the following commands with an account that has access.
```bash
git clone https://github.com/gaurav45273-cell/AI-Invoice-Generator.git
cd AI-Invoice-Generator
```
2. Configure the environment
Create `frontend/.env` with your Clerk publishable key.
```dotenv
VITE_CLERK_PUBLISHABLE_KEY=pk_test_replace_me
```
Create `backend/.env` with the keys from the same Clerk application and your Gemini key. The example uses local MongoDB. For Atlas, replace the connection string with your own.
```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017/ai_invoice
CLERK_PUBLISHABLE_KEY=pk_test_replace_me
CLERK_SECRET_KEY=sk_test_replace_me
GEMINI_API_KEY=replace_me
PORT=4000
```
Keep both `.env` files out of Git. Only the Clerk publishable key belongs in the frontend. Vite embeds variables prefixed with `VITE_` in the browser build.
3. Build and start
Run these commands from the project root.
```bash
npm ci --prefix frontend --include=dev
npm run build --prefix frontend
npm ci --prefix backend
npm start --prefix backend
```
Open localhost:4000. The health check should return `ok`.
Express serves both the built frontend and the API. The frontend calls `/api` on the current origin, and the Vite development server has no API proxy configured. Use the Express URL for the full app. Rebuild the frontend after changing its code or publishable key. Restart the backend after editing its environment file.
Project structure
Location	Purpose
frontend/src/pages	React pages for the dashboard, invoices, and business profile
frontend/src/components	AI prompt dialog, printable invoice preview, and shared UI styled with Tailwind CSS
backend/server.js	Express server, Clerk authentication, and static file serving
backend/routes/aiInvoiceRouter.js	Gemini prompts and response parsing
backend/models	Mongoose schemas for invoices and business profiles
render.yaml	Render build, startup, and health check configuration
Deploy on Render
Create a Render Blueprint from the repository and supply the five environment variables marked `sync: false` in render.yaml. Use a MongoDB instance reachable from Render and configure Clerk for the deployed domain. Set the frontend publishable key before the build runs. Once deployed, check `/healthz`, sign in, and save a test invoice.
Author
gaurav45273-cell
