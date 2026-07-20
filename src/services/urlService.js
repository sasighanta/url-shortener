const prisma = require("../lib/prisma");
const { nanoid } = require("nanoid");

const createShortUrl = async (originalUrl) => {
  if (!originalUrl) {
    throw new Error("URL is required");
  }

  try {
    new URL(originalUrl);
  } catch {
    throw new Error("Invalid URL");
  }

  const shortCode = nanoid(6);

  const url = await prisma.url.create({
    data: {
      originalUrl,
      shortCode,
    },
  });

  return {
    message: "Short URL created successfully",
    shortUrl: `http://localhost:3000/${url.shortCode}`,
    data: url,
  };
};

const getOriginalUrl = async (shortCode) => {
  const url = await prisma.url.findUnique({
    where: {
      shortCode,
    },
  });

  if (!url) {
    throw new Error("Short URL not found");
  }

  await prisma.url.update({
    where: {
      shortCode,
    },
    data: {
      clicks: {
        increment: 1,
      },
    },
  });

  return url.originalUrl;
};

const updateUrl = async (shortCode, originalUrl) => {
  if (!originalUrl) {
    throw new Error("URL is required");
  }

  try {
    new URL(originalUrl);
  } catch {
    throw new Error("Invalid URL");
  }

  const existingUrl = await prisma.url.findUnique({
    where: {
      shortCode,
    },
  });

  if (!existingUrl) {
    throw new Error("Short URL not found");
  }

  const updatedUrl = await prisma.url.update({
    where: {
      shortCode,
    },
    data: {
      originalUrl,
    },
  });

  return updatedUrl;
};

const deleteUrl = async (shortCode) => {
  const existingUrl = await prisma.url.findUnique({
    where: {
      shortCode,
    },
  });

  if (!existingUrl) {
    throw new Error("Short URL not found");
  }

  await prisma.url.delete({
    where: {
      shortCode,
    },
  });

  return {
    message: "URL deleted successfully",
  };
};

const getStatistics = async (shortCode) => {
  const url = await prisma.url.findUnique({
    where: {
      shortCode,
    },
  });

  if (!url) {
    throw new Error("Short URL not found");
  }

  return url;
};

module.exports = {
  createShortUrl,
  getOriginalUrl,
  updateUrl,
  deleteUrl,
  getStatistics,
};