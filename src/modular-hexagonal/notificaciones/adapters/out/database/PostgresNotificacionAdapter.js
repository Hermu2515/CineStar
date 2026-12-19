/**
 * @param {import('pg').Pool} pool
 * @returns {import('../../../application/ports/out/NotificacionesRepositoryPort.js').RepositorioNotificaciones}
 */

export function crearNotificacionesEnPostgres(pool) {
  return {
    async guardar(notificacion) {
      const sql = `
            INSERT INTO notificaciones(
            id, tipo, estado, mensaje, entidad_tipo, entidad_id, usuario_id, created_at
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            `;
      const valores = [
        notificacion.id,
        notificacion.tipo,
        notificacion.estado,
        notificacion.mensaje,
        notificacion.entidadTipo,
        notificacion.entidadId,
        notificacion.usuarioId,
        notificacion.createdAt,
      ];
      await pool.query(sql, valores);
    },

    async listar() {
      const sql = `
        SELECT id, tipo, estado, mensaje, entidad_tipo, entidad_id, usuario_id, created_at
        FROM notificaciones
        ORDER BY created_at DESC
        `;
      const { rows } = await pool.query(sql);
      return rows.map((row) =>
        Object.freeze({
          id: row.id,
          tipo: row.tipo,
          estado: row.estado,
          mensaje: row.mensaje,
          entidadTipo: row.entidad_tipo,
          entidadId: row.entidad_id,
          usuarioId: row.usuario_id,
          createdAt: new Date(row.created_at).toISOString(),
        }),
      );
    },
  };
}
