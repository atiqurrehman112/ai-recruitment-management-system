const fs = require("fs/promises");
const { PDFParse } = require("pdf-parse");

const extractTextFromPDF = async (filePath) => {
  const buffer = await fs.readFile(filePath);
  const parser = new PDFParse({ data: buffer });

  try {
    const result = await parser.getText();
    return (result.text || "").replace(/\s+/g, " ").trim();
  } finally {
    if (typeof parser.destroy === "function") {
      await parser.destroy();
    }
  }
};

module.exports = { extractTextFromPDF };
