const prisma = require('../lib/client');

class UserController {
  async getAllUsers(req, res) {
    try {
      const users = await prisma.users.findMany();

      res.json(users);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async findUserById(req, res) {
    try {
      const { id } = req.params.id;
      const users = await prisma.users.findUnique({
        where: { id: id },
        include: { todos: true },
      });

      if (!users)
        return res.status(404).json({ error: 'User tidak ditemukan!' });

      res.json(users);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async createUser(req, res) {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password)
        throw new Error('Isi dlu field yang kosong itu!');

      const users = await prisma.users.create({
        data: { name, email, passsword },
      });

      res.status(201).json(users);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new UserController();
