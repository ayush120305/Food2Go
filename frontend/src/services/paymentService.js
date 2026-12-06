export const paymentService = {
  processPayment: async (paymentDetails) => {
    // Simulated Zero-Budget Payment (Instant verification)
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          transactionId: `TXN-${Date.now()}`,
          method: paymentDetails.method,
          amount: paymentDetails.amount
        });
      }, 1000);
    });
  }
};