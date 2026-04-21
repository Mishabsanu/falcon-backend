import User from '../models/user.model.js';

// @desc    Get all workers
// @route   GET /api/workers
// @access  Private/Admin
const getWorkers = async (req, res) => {
  try {
    const workers = await User.find({ role: 'User' }).select('-password');
    res.json(workers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update worker
// @route   PUT /api/workers/:id
// @access  Private/Admin
const updateWorker = async (req, res) => {
  try {
    const worker = await User.findById(req.params.id);

    if (worker) {
      worker.name = req.body.name || worker.name;
      worker.phone = req.body.phone || worker.phone;
      worker.salary = req.body.salary || worker.salary;
      worker.status = req.body.status || worker.status;

      if (req.body.password) {
        worker.password = req.body.password;
      }

      const updatedWorker = await worker.save();
      res.json({
        _id: updatedWorker._id,
        name: updatedWorker.name,
        phone: updatedWorker.phone,
        role: updatedWorker.role,
        salary: updatedWorker.salary,
        status: updatedWorker.status
      });
    } else {
      res.status(404).json({ message: 'Worker not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete worker
// @route   DELETE /api/workers/:id
// @access  Private/Admin
const deleteWorker = async (req, res) => {
  try {
    const worker = await User.findById(req.params.id);
    if (worker) {
      await worker.deleteOne();
      res.json({ message: 'Worker removed' });
    } else {
      res.status(404).json({ message: 'Worker not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new worker
// @route   POST /api/workers
// @access  Private/Admin
const createWorker = async (req, res) => {
  const { name, phone, password, salary } = req.body;

  try {
    const userExists = await User.findOne({ phone });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const worker = await User.create({
      name,
      phone,
      password,
      role: 'User',
      salary: salary || 0
    });

    if (worker) {
      res.status(201).json({
        _id: worker._id,
        name: worker.name,
        phone: worker.phone,
        role: worker.role,
        salary: worker.salary,
        status: worker.status
      });
    } else {
      res.status(400).json({ message: 'Invalid worker data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getWorkers, createWorker, updateWorker, deleteWorker };
