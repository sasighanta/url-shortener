const urlService = require("../services/urlService");

const createShortUrl = async (req, res) => {
  try {
    const { url } = req.body;

    const result = await urlService.createShortUrl(url);

    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

const getOriginalUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const originalUrl = await urlService.getOriginalUrl(shortCode);

    res.redirect(originalUrl);
  } catch (error) {
    res.status(404).json({
      message: error.message,
    });
  }
};

const updateUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;
    const { url } = req.body;

    const updatedUrl = await urlService.updateUrl(shortCode, url);

    res.status(200).json({
      message: "URL updated successfully",
      data: updatedUrl,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

const deleteUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const result = await urlService.deleteUrl(shortCode);

    res.status(200).json(result);
  } catch (error) {
    res.status(404).json({
      message: error.message,
    });
  }
};

const getStatistics = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const stats = await urlService.getStatistics(shortCode);

    res.status(200).json(stats);
  } catch (error) {
    res.status(404).json({
      message: error.message,
    });
  }
};

module.exports = {
  createShortUrl,
  getOriginalUrl,
  updateUrl,
  deleteUrl,
  getStatistics,
};