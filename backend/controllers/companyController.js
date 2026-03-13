exports.updateCompany = async (req, res) => {
  try {
    const { id } = req.params;
    const { nit, nombre, direccion, telefono, email, activo } = req.body;
    const [result] = await db.query(
      'UPDATE empresas SET nit = ?, nombre = ?, direccion = ?, telefono = ?, email = ?, activo = ? WHERE id = ?',
      [nit, nombre, direccion, telefono, email, activo, id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Empresa no encontrada' });
    }
    res.json({ success: true, message: 'Empresa actualizada correctamente' });
  } catch (error) {
    console.error('Error al actualizar empresa:', error);
    res.status(500).json({ success: false, message: 'Error al actualizar empresa', error: error.message });
  }
};

exports.deleteCompany = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query(
      'UPDATE empresas SET activo = FALSE WHERE id = ?',
      [id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Empresa no encontrada' });
    }
    res.json({ success: true, message: 'Empresa eliminada correctamente' });
  } catch (error) {
    console.error('Error al eliminar empresa:', error);
    res.status(500).json({ success: false, message: 'Error al eliminar empresa', error: error.message });
  }
};

exports.getCompanyById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM empresas WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Empresa no encontrada' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Error al obtener empresa:', error);
    res.status(500).json({ success: false, message: 'Error al obtener empresa', error: error.message });
  }
};
const db = require('../config/database');

exports.getCompanies = async (req, res) => {
  try {
    const [companies] = await db.query(
      'SELECT * FROM empresas WHERE activo = TRUE ORDER BY nombre'
    );
    res.json({
      success: true,
      data: companies
    });
  } catch (error) {
    console.error('Error al obtener empresas:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener empresas',
      error: error.message
    });
  }
};

exports.createCompany = async (req, res) => {
  try {
    const { nit, nombre, direccion, telefono, email } = req.body;
    if (!nit || !nombre) {
      return res.status(400).json({
        success: false,
        message: 'El NIT y el nombre son requeridos'
      });
    }
    const [result] = await db.query(
      'INSERT INTO empresas (nit, nombre, direccion, telefono, email) VALUES (?, ?, ?, ?, ?)',
      [nit, nombre, direccion, telefono, email]
    );
    res.status(201).json({
      success: true,
      message: 'Empresa creada exitosamente',
      data: { id: result.insertId }
    });
  } catch (error) {
    console.error('Error al crear empresa:', error);
    res.status(500).json({
      success: false,
      message: 'Error al crear empresa',
      error: error.message
    });
  }
};
