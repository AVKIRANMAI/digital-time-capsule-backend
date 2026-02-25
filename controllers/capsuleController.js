const { v4: uuidv4 } = require("uuid");
const supabase = require("../config/supabaseClient");

const capsuleModel = require("../models/capsuleModel");
const mediaModel = require("../models/mediaModel");
const shareModel = require("../models/shareModel");
const milestoneModel = require("../models/milestoneModel");
const recipientModel = require("../models/recipientModel");
const scheduledMessageModel = require("../models/scheduledMessageModel");

exports.createCapsule = async (req, res, next) => {
  try {
    const { title, message, unlock_date, theme } = req.body;

    const data = await capsuleModel.createCapsule({
      user_id: req.user.id,
      title,
      message,
      unlock_date,
      theme: theme || "default",
      is_locked: true,
    });

    res.status(201).json({ message: "Capsule created", data });
  } catch (error) {
    next(error);
  }
};

exports.getCapsules = async (req, res, next) => {
  try {
    const capsules = await capsuleModel.getCapsulesByUser(req.user.id);
    res.json(capsules);
  } catch (error) {
    next(error);
  }
};

exports.uploadMedia = async (req, res, next) => {
  try {
    const file = req.file;
    const { capsule_id } = req.body;

    const fileName = `${uuidv4()}-${file.originalname}`;

    await supabase.storage
      .from("capsule-media")
      .upload(fileName, file.buffer);

    const publicUrl = `${process.env.SUPABASE_URL}/storage/v1/object/public/capsule-media/${fileName}`;

    await mediaModel.saveMedia({
      capsule_id,
      file_url: publicUrl,
      file_type: file.mimetype,
    });

    res.json({ message: "File uploaded", url: publicUrl });
  } catch (error) {
    next(error);
  }
};

exports.generateShareLink = async (req, res, next) => {
  try {
    const { capsule_id, expiry_date } = req.body;
    const token = uuidv4();

    await shareModel.createShareLink({
      capsule_id,
      token,
      expiry_date,
    });

    res.json({
      share_url: `http://localhost:5000/api/capsules/share/${token}`,
    });
  } catch (error) {
    next(error);
  }
};

exports.accessSharedCapsule = async (req, res, next) => {
  try {
    const { token } = req.params;

    const data = await shareModel.findByToken(token);

    if (!data)
      return res.status(404).json({ message: "Invalid link" });

    if (new Date() > new Date(data.expiry_date))
      return res.json({ message: "Link expired" });

    res.json(data.capsules);
  } catch (error) {
    next(error);
  }
};
// =======================
// LOCK CAPSULE
// =======================
exports.lockCapsule = async (req, res, next) => {
  try {
    const { id } = req.params;

    const updated = await capsuleModel.updateCapsule(id, {
      is_locked: true,
    });

    res.json({ message: "Capsule locked", updated });
  } catch (error) {
    next(error);
  }
};

// =======================
// UNLOCK CAPSULE
// =======================
exports.unlockCapsule = async (req, res, next) => {
  try {
    const { id } = req.params;

    const capsule = await capsuleModel.findCapsuleById(id);

    if (!capsule)
      return res.status(404).json({ message: "Capsule not found" });

    if (new Date() < new Date(capsule.unlock_date))
      return res.json({ message: "Cannot unlock yet" });

    const updated = await capsuleModel.updateCapsule(id, {
      is_locked: false,
    });

    res.json({ message: "Capsule unlocked", updated });
  } catch (error) {
    next(error);
  }
};
// =======================
// DELETE CAPSULE
// =======================
exports.deleteCapsule = async (req, res, next) => {
  try {
    const { id } = req.params;

    const capsule = await capsuleModel.findCapsuleById(id);

    if (!capsule) {
      return res.status(404).json({ message: "Capsule not found" });
    }

    await capsuleModel.deleteCapsule(id);

    res.json({ message: "Capsule deleted successfully" });
  } catch (error) {
    next(error);
  }
};