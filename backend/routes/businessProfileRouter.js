import express from "express";
import multer from "multer";
import path from "path";

import { createBusinessProfile, getMyBusinessProfile, updateBusinessProfile } from "../controllers/businessProfileController.js";

const businessProfileRouter = express.Router();


const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 1024 * 1024, files: 3 },
    fileFilter: (_, file, cb) => cb(null, ['image/jpeg','image/png','image/webp'].includes(file.mimetype))
});

//create a business profile
businessProfileRouter.post(
    '/',
    upload.fields([
        { name: 'logoName', maxCount: 1 },
        { name: 'stampName', maxCount: 1 },
        { name: 'signatureNameMeta', maxCount: 1 },
    ]),
    createBusinessProfile
);

// to update profile
businessProfileRouter.put(
    '/:id',
    upload.fields([
        { name: 'logoName', maxCount: 1 },
        { name: 'stampName', maxCount: 1 },
        { name: 'signatureNameMeta', maxCount: 1 },
    ]),
    updateBusinessProfile
);

businessProfileRouter.get('/me', getMyBusinessProfile);

export default businessProfileRouter;