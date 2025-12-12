
const prisma = require('../prisma');


exports.getAllVehicles = async (req, res) => {
    try {
    //
    const vehicles = await prisma.vehicle.findMany();

    res.json({
      status: 'success',
      message: 'vehicle retrieved successfully',
      data: vehicles,
    });
  } 
 catch (error) {
    console.error('Error fetching vehicles:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to fetch vehicles' },
    });
  }
};

exports.getVehicleById = async (req, res) => {
    const vehicleId = req.params.id;
    // Logic to get a vehicle by ID
    res.send(`Get vehicle with ID: ${vehicleId}`);
};

exports.createVehicle = async(req, res) => {
    const { plateNumber, brand, model,vehicleType,capacity } = req.body;
      if (!plateNumber || typeof capacity !== 'number') {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid request body',
      error: {
        detail: 'name is required and capacity must be a number',
      },
    });
  }
  try {
    const newvehicle = await prisma.vehicle.create({
      data: {
        plateNumber,       //name: name,
        brand: building || null,
        model,
        vehicleType,
        capacity,
      },
    });
        res.status(201).json({
      status: 'success',
      message: 'vehicle created successfully',
      data: newvehicle,
    });
  } catch (error) {
    console.error('Error creating vehicle:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to create vehicle' },
    });
  }
    // Logic to create a new vehicle
   
};

exports.updateVehicle = async (req, res) => {
    const vehicleId = req.params.id;
    const vehicleData = req.body;
    // Logic to update a vehicle by ID
    res.send(`Update vehicle with ID: ${vehicleId}`);
};

exports.deleteVehicle = (req, res) => {
    const vehicleId = req.params.id;
    // Logic to delete a vehicle by ID
    res.send(`Delete vehicle with ID: ${vehicleId}`);
};
