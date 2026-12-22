//Módulo de reservas y notificaciones
export function flujoConfirmarReserva({
  confirmarReserva,
  registrarConfirmacion,
}) {
  return async (solicitud) => {
    const reserva = await confirmarReserva(solicitud);
    try {
      await registrarConfirmacion(reserva);
      return { ...reserva, confirmacion: "registrada" };
    } catch {
      // La reserva ya fue confirmada. Informamos el fallo sin duplicar la operación.
      return { ...reserva, confirmacion: "no_registrada" };
    }
  };
}
