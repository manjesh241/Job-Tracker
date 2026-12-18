import mongoose from 'mongoose';
import Application, { STATUSES } from '../models/Application.js';

// Only these fields may be set by the client.
const pick = ({ company, role, status, deadline, notes } = {}) =>
  Object.fromEntries(
    Object.entries({ company, role, status, deadline, notes }).filter(([, v]) => v !== undefined)
  );

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const fail = (res, code, message) => res.status(code).json({ message });

export async function list(req, res) {
  const { status, search, sort } = req.query;
  const filter = {};
  if (STATUSES.includes(status)) filter.status = status;
  if (search) {
    const regex = new RegExp(escapeRegex(String(search)), 'i');
    filter.$or = [{ company: regex }, { role: regex }];
  }

  if (sort === 'deadline') {
    res.json(
      await Application.aggregate([
        { $match: filter },
        { $addFields: { noDeadline: { $eq: ['$deadline', null] } } },
        { $sort: { noDeadline: 1, deadline: 1, createdAt: -1 } },
      ])
    );
  } else {
    res.json(await Application.find(filter).sort({ createdAt: -1 }));
  }
}

export async function stats(req, res) {
  const rows = await Application.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
  const counts = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  rows.forEach((r) => (counts[r._id] = r.count));
  res.json(counts);
}

export async function create(req, res) {
  res.status(201).json(await Application.create(pick(req.body)));
}

export async function update(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return fail(res, 400, 'Invalid id');
  const doc = await Application.findByIdAndUpdate(req.params.id, pick(req.body), {
    new: true,
    runValidators: true,
  });
  return doc ? res.json(doc) : fail(res, 404, 'Application not found');
}

export async function remove(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return fail(res, 400, 'Invalid id');
  const doc = await Application.findByIdAndDelete(req.params.id);
  return doc ? res.status(204).end() : fail(res, 404, 'Application not found');
}
