import Configuration from "../models/configuration.model.js";

// GET /api/configurations/:id
export const getConfiguration = async (req, res, next) => {
  try {
    const { id } = req.params;
    const config = await Configuration.findOne({ configId: id });

    if (!config) {
      return res.status(404).json({ message: "Configuration not found" });
    }

    return res.status(200).json(config.arrayData);
  } catch (error) {
    next(error);
  }
};

// PUT /api/configurations/:id
export const updateRemark = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { remark } = req.body;

    if (!remark || remark.trim() === "") {
      return res.status(400).json({ message: "Remark is required" });
    }

    const config = await Configuration.findOneAndUpdate(
      { configId: id },
      { remark },
      { new: true }
    );

    if (!config) {
      return res.status(404).json({ message: "Configuration not found" });
    }

    return res.status(200).json({ message: "success", remark: config.remark });
  } catch (error) {
    next(error);
  }
};
