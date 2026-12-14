const getTasks = async (req, res) => {
    try {
        const { search, status, priority } = req.query;

        let filter = {};

        if (search) {
            filter.title = { $regex: search, $options: "i" };
        }

        if (status) {
            filter.status = status;
        }

        if (priority) {
            filter.priority = priority;
        }

        const tasks = await Task.find(filter);

        res.status(200).json(tasks);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};