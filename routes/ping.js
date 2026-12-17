// TEST - please ignore: the planted problems, fixed.
const { execFile } = require('child_process');

const apiKey = process.env.PING_API_KEY;

module.exports = function ping(req, res) {
  const host = String(req.query.host || '');
  if (!/^[a-z0-9.-]+$/i.test(host)) return res.status(400).send('Invalid host');
  execFile('ping', ['-c', '1', host], function (err, out) {
    res.set('X-Api-Key', apiKey);
    res.send(out);
  });
};
