const express = require('express');
const { execFile } = require('child_process');
const app = express();
app.get('/run', (req, res) => {
  const dir = typeof req.query.dir === 'string' && req.query.dir.length > 0 ? req.query.dir : '.';
  execFile('ls', [dir], (err, out) => {
    if (err) {
      return res.status(400).send(err.message);
    }
    res.send(out);
  });
});
app.get('/hello', (req, res) => {
  res.send('<h1>Hello ' + req.query.name + '</h1>');
});
app.listen(3000);
