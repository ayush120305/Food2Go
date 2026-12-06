export const sendOrderConfirmationEmail = async (userEmail, orderCode, total) => {
  console.log(`[Email Service] (Zero-budget simulated dispatch) Confirmation for #${orderCode} sent to ${userEmail}. Total: ₹${total}`);
  return true;
};