const router = require("express").Router();
const Topic = require("../models/Topic");

// GET
router.get("/", async (req, res) => {
  const data = await Topic.find();
  res.json(data);
});

// ADD topic
router.post("/", async (req, res) => {
  const topic = new Topic({
    name: req.body.name,
    hrs: req.body.hrs,
    projects: []
  });

  await topic.save();
  res.json(topic);
});

// ADD project link
router.put("/:id/project", async (req, res) => {
  const topic = await Topic.findById(req.params.id);
  topic.projects.push(req.body.link);

  // auto complete
  if (topic.projects.length >= 3) {
    topic.completed = true;
  }

  await topic.save();
  res.json(topic);
});

// TOGGLE checkbox
router.put("/:id/toggle", async (req, res) => {
  const topic = await Topic.findById(req.params.id);
  topic.completed = !topic.completed;
  await topic.save();
  res.json(topic);
});

router.put("/:id/toggle", async (req, res) => {
  const topic = await Topic.findById(req.params.id);

  const completedProjects = topic.projects.filter(p => p).length;

  if (completedProjects < 5) {
    return res.status(400).json({
      msg: "Complete all 5 projects first",
    });
  }

  topic.completed = !topic.completed;
  await topic.save();

  res.json(topic);
});

router.put("/:id", async (req, res) => {
  const { name, hrs } = req.body;

  const updated = await Topic.findByIdAndUpdate(
    req.params.id,
    { name, hrs },
    { new: true }
  );

  res.json(updated);
});

module.exports = router;