const styleProxy = new Proxy(
  {},
  {
    get: (_, property) => {
      if (property === "__esModule") {
        return true;
      }
      return property;
    },
  },
);

module.exports = styleProxy;
module.exports.default = styleProxy;
