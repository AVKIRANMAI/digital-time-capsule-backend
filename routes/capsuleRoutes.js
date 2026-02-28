// const express = require("express");
// const router = express.Router();
// const capsuleController = require("../controllers/capsuleController");
// const authMiddleware = require("../middleware/authMiddleware");
// const upload = require("../utils/upload");

// router.post("/", authMiddleware, capsuleController.createCapsule);
// router.get("/", authMiddleware, capsuleController.getCapsules);
// router.patch("/lock/:id", authMiddleware, capsuleController.lockCapsule);
// router.patch("/unlock/:id", authMiddleware, capsuleController.unlockCapsule);
// router.delete("/:id", authMiddleware, capsuleController.deleteCapsule);
// router.post("/upload", authMiddleware, upload.single("file"), capsuleController.uploadMedia);
// router.post("/secret", authMiddleware, capsuleController.addSecretMessage);
// router.post("/milestone", authMiddleware, capsuleController.addMilestone);
// router.post("/recipient", authMiddleware, capsuleController.addRecipient);
// router.post("/share", authMiddleware, capsuleController.generateShareLink);
// router.get("/share/:token", capsuleController.accessSharedCapsule);
// router.post("/schedule", authMiddleware, capsuleController.scheduleMessage);
// router.get("/dashboard", authMiddleware, capsuleController.dashboardSummary);

// module.exports = router;

const express = require("express");
const router = express.Router();
const capsuleController = require("../controllers/capsuleController");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../utils/upload");

router.post("/", authMiddleware, capsuleController.createCapsule);
router.get("/", authMiddleware, capsuleController.getCapsules);
router.patch(
  "/lock/:id",
  authMiddleware,
  capsuleController.lockCapsule
);

router.get(
  "/secret/:id",
  authMiddleware,
  capsuleController.getSecretMessage
);

router.patch(
  "/unlock/:id",
  authMiddleware,
  capsuleController.unlockCapsule
);
router.delete(
  "/:id",
  authMiddleware,
  capsuleController.deleteCapsule
);

router.post("/upload", authMiddleware, upload.single("file"), capsuleController.uploadMedia);
router.post("/share", authMiddleware, capsuleController.generateShareLink);
router.get("/share/:token", capsuleController.accessSharedCapsule);


module.exports = router;