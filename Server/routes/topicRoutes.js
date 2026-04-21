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

module.exports = router;