/**
 * Reglas de arquitectura en capas para CineStar
 */
module.exports = {
  forbidden: [
    {
      name: 'sin-dependencias-circulares',
      comment: 'Evita ciclos entre módulos de CineStar.',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
    {
      name: 'presentacion-no-accede-a-persistencia',
      comment: 'Rutas y controladores deben pasar por los servicios de aplicación.',
      severity: 'error',
      from: { path: '^src/presentation/' },
      to: { path: '^src/persistence/' },
    },
    {
      name: 'aplicacion-no-depende-de-presentacion-ni-frameworks',
      comment: 'Los casos de uso de CineStar no deben importar Express, pg ni controladores.',
      severity: 'error',
      from: { path: '^src/application/' },
      to: { path: '^(src/presentation/|node_modules/(express|pg)/)' },
    },
    {
      name: 'dominio-no-depende-de-capas-ni-frameworks',
      comment: 'Las entidades y errores del dominio deben mantenerse puros.',
      severity: 'error',
      from: { path: '^src/domain/' },
      to: { path: '^(src/(presentation|application|persistence)/|node_modules/(express|pg)/)' },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
  },
};