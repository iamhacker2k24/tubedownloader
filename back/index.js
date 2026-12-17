const getVideoData = require("a2zdownloader");

const main = async (url, options = {}) => {
  const data = await getVideoData(url, options);
  return data;
};

module.exports = main;
module.exports.default = main;

