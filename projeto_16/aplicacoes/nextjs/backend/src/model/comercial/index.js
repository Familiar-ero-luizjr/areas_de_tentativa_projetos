const { Schema, model } = require("mongoose");
const oid = Schema.Types.ObjectId;
const notification = new Schema(
  {
    user: { type: oid, required: true, index: true },
    title: String,
    message: String,
    destination: String,
    read: { type: Boolean, default: false },
  },
  { timestamps: true },
);
const subscription = new Schema(
  {
    user: { type: oid, required: true, index: true },
    plan: String,
    status: String,
    until: Date,
  },
  { timestamps: true },
);
const course = new Schema({
  name: String,
  description: String,
  modules: [String],
});
const office = new Schema({
  name: String,
  modality: String,
  members: [{ user: oid, name: String, role: String }],
  distribution: String,
});
const request = new Schema(
  {
    client: { type: oid, required: true, index: true },
    lawyer: { type: oid, required: true, index: true },
    area: String,
    type: String,
    status: String,
    deadline: Date,
    description: String,
    channels: [String],
    released: [String],
    reason: { type: String, select: false },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);
request.index(
  { client: 1, lawyer: 1 },
  { unique: true, partialFilterExpression: { active: true } },
);
module.exports = {
  Notification: model("Notification", notification),
  Subscription: model("Subscription", subscription),
  Course: model("Course", course),
  Office: model("Office", office),
  Request: model("Request", request),
};
