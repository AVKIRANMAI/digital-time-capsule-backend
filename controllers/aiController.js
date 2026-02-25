exports.generatePrediction = async (req, res) => {
  const { topic } = req.body;

  const suggestions = [
    `In 5 years, I believe ${topic} will change significantly.`,
    `I predict that my journey in ${topic} will be successful.`,
    `Future me, remember how passionate you were about ${topic}.`,
  ];

  res.json({ suggestions });
};exports.generatePrediction = async (req, res) => {
  const { topic } = req.body;

  const suggestions = [
    `In 5 years, I believe ${topic} will change significantly.`,
    `I predict that my journey in ${topic} will be successful.`,
    `Future me, remember how passionate you were about ${topic}.`,
  ];

  res.json({ suggestions });
};