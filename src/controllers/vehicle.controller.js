import Vehicle from '../models/vehicle.model.js';

// @desc    Get all vehicles
// @route   GET /api/vehicles
// @access  Private/Admin
const getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find();
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add new vehicle
// @route   POST /api/vehicles
// @access  Private/Admin
const addVehicle = async (req, res) => {
  const { vehicle_number, type, status } = req.body;

  try {
    const vehicleExists = await Vehicle.findOne({ vehicle_number });
    if (vehicleExists) return res.status(400).json({ message: 'Vehicle already exists' });

    const vehicle = await Vehicle.create({
      vehicle_number,
      type,
      status
    });

    res.status(201).json(vehicle);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update vehicle status
// @route   PUT /api/vehicles/:id
// @access  Private/Admin
const updateVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });

    vehicle.status = req.body.status || vehicle.status;
    vehicle.type = req.body.type || vehicle.type;
    vehicle.vehicle_number = req.body.vehicle_number || vehicle.vehicle_number;

    await vehicle.save();
    res.json(vehicle);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getVehicles, addVehicle, updateVehicle };
