const express = require('express');
const app = express();
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
let cas = [];
let deliverables = [];
app.get('/', (req, res) => {
    res.render('index', { cas, deliverables });
});
app.get('/cas', (req, res) => {
    res.render('cas', { cas });
});
app.post('/cas/add', (req, res) => {
    const { module, caName, dateTime, venue } = req.body;
    cas.push({ module, caName, dateTime, venue });
    res.redirect('/cas');
});
app.get('/cas/delete/:index', (req, res) => {
    const index = req.params.index;
    cas.splice(index, 1);
    res.redirect('/cas');
});
app.get('/cas/edit/:index', (req, res) => {
    const index = req.params.index;
    res.render('editCa', { ca: cas[index], index });
});
app.post('/cas/edit/:index', (req, res) => {
    const index = req.params.index;
    const { module, caName, dateTime, venue } = req.body;
    cas[index] = { module, caName, dateTime, venue };
    res.redirect('/cas');
});
app.get('/deliverables', (req, res) => {
    res.render('deliverables', { deliverables });
});
app.post('/deliverables/add', (req, res) => {
    const { module, taskName, deadline } = req.body;
    deliverables.push({ module, taskName, deadline });
    res.redirect('/deliverables');
});
app.get('/deliverables/delete/:index', (req, res) => {
    const index = req.params.index;
    deliverables.splice(index, 1);
    res.redirect('/deliverables');
});
app.get('/deliverables/edit/:index', (req, res) => {
    const index = req.params.index;
    res.render('editDeliverable', { deliverable: deliverables[index], index });
});
app.post('/deliverables/edit/:index', (req, res) => {
    const index = req.params.index;
    const { module, taskName, deadline } = req.body;
    deliverables[index] = { module, taskName, deadline };
    res.redirect('/deliverables');
});
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});