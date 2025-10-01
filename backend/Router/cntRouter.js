const { Router } = require('express');

const { createContact, allContacts, singleContact, updateContacts, deleteContact } = require('../Controller/cntController');

const router = Router();

router.post('/contact', createContact);
router.get('/contact', allContacts);
router.get('/contact/:id', singleContact);
router.delete('/contact/:id', deleteContact)
router.patch('/contact/:id', updateContacts)

module.exports = router;