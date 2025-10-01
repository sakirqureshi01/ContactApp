const {Schema, model} = require('mongoose')
let cntSchema = new Schema({
    fname:{
        type: 'string',
        required: true
    },
    lname:{
        type: 'string',
        require: true
    },
    phone:{
        type: 'number',
        require: true
    },
    loc:{
        type: 'string',
        require: true,
        enum:['mobile', 'sim', 'email']
    }
})

module.exports = model('contact', cntSchema)