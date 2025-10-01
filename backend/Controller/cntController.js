const cntSchema = require("../model/contactSchema");

exports.createContact = async (req, res) => {
  let payload = {
    fname: req.body.fname,
    lname: req.body.lname,
    phone: req.body.phone,
    loc: req.body.loc,
  };

  await cntSchema.create(payload);
  res.json({ success: true, message: "Successfully contact saved", payload });
};

exports.allContacts = async (req, res) => {
  let payload = await cntSchema.find();
  res.json({
    success: true,
    message: "Successfully fetched contacts",
    payload,
  });
};

exports.singleContact = async (req, res) => {
  let payload = await cntSchema.findOne({ _id: req.params.id });
  res.json({
    success: true,
    message: "Successfully fetched Single Contact",
    payload,
  });
};

exports.updateContacts = async (req, res) => {
  let payload = await cntSchema.findById({ _id: req.params.id });
  payload.fname = req.body.fname;
  payload.lname = req.body.lname;
  payload.phone = req.body.phone;
  payload.loc = req.body.loc;
  payload.save();

  res.json({
    success: true,
    message: "Post updated successfully",
    payload,
  });
};



exports.deleteContact = async (req, res) => {
  let payload = await cntSchema.deleteOne({ _id: req.params.id });
  res.json({ success: true, message: "Successfully deleted Contact", payload });
};
