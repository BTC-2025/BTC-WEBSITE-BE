const express = require('express')
const {createConsultant} = require('../controllers/consultantController')

const router = express.Router()

router.post('/createconsult',createConsultant)

module.exports = router