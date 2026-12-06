export const sendPushNotification = (io, orderId, status) => {
  if (io) {
    io.to(orderId).emit('order_status_updated', {
      orderId,
      status,
      timestamp: new Date().toISOString()
    });
    console.log(`[Socket.io] Emitted status: "${status}" to room "${orderId}"`);
  }
};