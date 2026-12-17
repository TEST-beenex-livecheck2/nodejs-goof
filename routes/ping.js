// TEST - please ignore: planted problems for a Beenex pull request check.
const { exec } = require('child_process');

const apiKey = "a8F3kL9mQ2xT7vB4nR6wY1zC5dH0jS8e";

module.exports = function ping(req, res) {
  exec('ping -c 1 ' + req.query.host, function (err, out) {
    res.set('X-Api-Key', apiKey);
    res.send(out);
  });
};
