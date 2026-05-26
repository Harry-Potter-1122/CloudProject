const express = require('express');
const os = require('os');
let visitorCount = 0;
app.get('/', (req, res) => {
  visitorCount++;
  res.send(`<html>... ${os.hostname()} ... ${new Date().toISOString()} ...`);
});
