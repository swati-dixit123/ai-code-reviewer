const aiService = require("../services/ai.service");

module.exports.getReview = async (req, res) => {

  const { code, type } = req.body;

  if (!code) {
    return res.status(400).send("Code is required");
  }

  try {

    const result = await aiService(code, type);

    res.json({ result });

  } 
  catch (error) 
  {
    console.error(error);
    res.status(500).send("Server Error");

  }

};