const express = require("express");
const router = express.Router();

const urlController = require("../controllers/urlController");

router.post("/", urlController.createShortUrl);
router.get("/stats/:shortCode", urlController.getStatistics);
router.get("/:shortCode", urlController.getOriginalUrl);
router.put("/:shortCode", urlController.updateUrl);
router.delete("/:shortCode", urlController.deleteUrl);

module.exports = router;