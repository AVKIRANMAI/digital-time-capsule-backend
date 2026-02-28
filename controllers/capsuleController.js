const { v4: uuidv4 } = require("uuid");
const supabase = require("../config/supabaseClient");
const { sendEmail } = require("../utils/emailService");
const capsuleModel = require("../models/capsuleModel");
const mediaModel = require("../models/mediaModel");
const shareModel = require("../models/shareModel");
const milestoneModel = require("../models/milestoneModel");
const recipientModel = require("../models/recipientModel");
const secretMessageModel = require("../models/secretMessageModel");
const scheduledMessageModel = require("../models/scheduledMessageModel");

exports.createCapsule = async (req, res, next) => {
  try {
    const {
      title,
      message,
      unlock_date,
      theme,
      secretMessage,
      recipientEmail,
    } = req.body;

    if (!title || !message || !unlock_date) {
      return res.status(400).json({
        message: "All required fields must be filled",
      });
    }

    // 1️⃣ Create capsule
    const capsule = await capsuleModel.createCapsule({
      user_id: req.user.id,
      title,
      message,
      unlock_date,
      theme: theme || "default",
      is_locked: true,
    });
    console.log("Capsule created:", capsule);
    // 2️⃣ Save secret message (if exists)
    if (secretMessage) {
      await secretMessageModel.createSecretMessage({
        capsule_id: capsule.id,
        message: secretMessage,
      });
    }

    // 3️⃣ Save recipient (if exists)
    if (recipientEmail) {
      await recipientModel.createRecipient({
        capsule_id: capsule.id,
        email: recipientEmail,
      });
    }

    res.status(201).json({
      message: "Capsule created successfully",
      data: capsule,
    });

  } catch (error) {
    console.error("CREATE CAPSULE ERROR:");
    console.error(error);
    res.status(500).json({
      message: "Something went wrong",
      error: error.message,
    });
  }
};

// exports.getCapsules = async (req, res, next) => {
//   try {
//     const capsules = await capsuleModel.getCapsulesByUser(req.user.id);
//     res.json(capsules);
//   } catch (error) {
//     next(error);
//   }
// };
exports.getCapsules = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from("capsules")
      .select(`
        *,
        media (
          file_url,
          file_type
        )
      `)
      .eq("user_id", req.user.id);

    if (error) throw error;

    res.json(data);
  } catch (error) {
    next(error);
  }
};
exports.getSecretMessage = async (req, res, next) => {
  try {
    const { id } = req.params;

    const secret = await secretMessageModel.getSecretMessage(id);

    res.json(secret);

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

    const recipients =
      await recipientModel.getRecipientsByCapsule(id);

    for (let r of recipients) {
      await sendEmail(
        r.email,
        "🎉 A Time Capsule Has Unlocked!",
        `
        <h2>Your Time Capsule is Ready!</h2>
        <p>A capsule has just unlocked.</p>
        <a href="http://localhost:5173/capsule/${id}">
          View Capsule
        </a>
        `
      );
    }

    res.json({
      message: "Capsule unlocked and emails sent",
      updated,
    });

  } catch (error) {
    next(error);
  }
};
// =======================
// GET SINGLE CAPSULE
// =======================
exports.getSingleCapsule = async (req, res, next) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from("capsules")
      .select(`
        *,
        media (
          file_url,
          file_type
        )
      `)
      .eq("id", id)
      .single();

    if (error) throw error;

    res.json(data);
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
