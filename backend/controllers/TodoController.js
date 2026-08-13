const prisma = require('../lib/client');

class TodoController {
  async getAllDataTodo(req, res) {
    try {
      const todos = await prisma.todos.findMany();

      res.status(200).json({
        status: 200,
        data: todos,
        message: 'Berhasil mendapatkan Data',
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async createTodo(req, res) {
    try {
      const { title, is_complete } = req.body;

      if (!title) throw new Error('Title harus diisi!');

      let todos = await prisma.todos.create({
        data: {
          title: title,
          is_completed: is_complete,
        },
      });

      res.status(201).json({
        status: 200,
        data: todos,
        message: 'Berhasil menambahkan Data!',
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getTodoById(req, res) {
    try {
      const id = req.params.id;

      if (!id) throw new Error('Ini datsnya gada');

      let result = await prisma.todos.findFirst({
        where: { id: Number(id) },
      });

      if (!result) {
        return res.status(404).json({
          status: 404,
          data: result,
          message: 'datanya ga ketemu nih !',
        });
      }

      res
        .status(200)
        .json({ status: 200, data: result, message: 'Mendapatkan Data!' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async deleteTodo(req, res) {
    try {
      const id = req.params.id;

      if (!id) throw new Error('Id nya ga ada');

      const result = await prisma.todos.delete({
        where: { id: Number(id) },
      });

      res.status(200).json({
        status: 200,
        data: result,
        message: 'Berhasil Menghapus Data!',
      });
    } catch (error) {
      if (error.code === 'P2025') {
        return res.status(404).json({
          status: 404,
          message: 'Data yang mau dihapus nggak ketemu!',
        });
      }
      res.status(500).json({ error: error.message });
    }
  }

  async updateTodo(req, res) {
    try {
      const id = req.params.id;
      console.log({ id });
      const { title, is_complete } = req.body;

      if (!title) throw new Error('Title harus diisi!');

      const result = await prisma.todos.findFirst({
        where: { id: Number(id) },
      });

      if (!result) {
        throw new Error('Data tida ketemu');
      }

      let todos = await prisma.todos.update({
        where: { id: Number(id) },
        data: {
          title: title,
          is_completed: is_complete,
        },
      });

      res.status(201).json({
        status: 200,
        data: todos,
        message: 'Berhasil Merubah Data!',
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new TodoController();
