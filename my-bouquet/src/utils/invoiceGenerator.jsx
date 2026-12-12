export const downloadInvoice = (order) => {
  if (!order) return;

  const subtotal = order.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = order.total - subtotal;

  const itemsRows = order.items
    .map(
      (item, index) => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">${index + 1}</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">
          <strong>${item.name}</strong>
          ${
            item.customization
              ? `<br/><span style="font-size: 12px; color: #666;">Color: ${item.customization.yarnColor}${
                  item.customization.wrapStyle ? ` | ${item.customization.wrapStyle}` : ''
                }${
                  item.customization.giftNote ? ` | Note: "${item.customization.giftNote}"` : ''
                }</span>`
              : ''
          }
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">₹${item.price}</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">₹${
          item.price * item.quantity
        }</td>
      </tr>
    `
    )
    .join('');

  const invoiceHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Invoice_${order.orderId}</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; color: #222; padding: 30px; max-width: 780px; margin: auto; }
          .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #d6336c; padding-bottom: 15px; margin-bottom: 25px; }
          .brand { font-size: 26px; font-weight: bold; color: #d6336c; }
          .meta { text-align: right; font-size: 13px; color: #555; }
          .box-row { display: flex; justify-content: space-between; gap: 20px; margin-bottom: 25px; font-size: 14px; }
          .box { flex: 1; background: #fff5f8; padding: 14px; border-radius: 8px; }
          table { width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px; }
          th { background: #d6336c; color: #fff; padding: 10px; text-align: left; }
          .totals { width: 260px; margin-left: auto; font-size: 14px; }
          .totals div { display: flex; justify-content: space-between; padding: 6px 0; }
          .grand { font-size: 17px; font-weight: bold; color: #d6336c; border-top: 2px solid #eee; padding-top: 10px !important; }
          .footer { text-align: center; margin-top: 40px; font-size: 12px; color: #777; border-top: 1px solid #eee; padding-top: 15px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="brand">MyBouquet</div>
            <div style="font-size: 12px; color: #666;">Handmade Crochet & Wool Crafts</div>
          </div>
          <div class="meta">
            <div style="font-size: 18px; font-weight: bold; color: #222;">ORDER INVOICE</div>
            <div>Order ID: <strong>${order.orderId}</strong></div>
            <div>Date: ${order.date}</div>
            <div>Status: ${order.status || 'Order Placed'}</div>
          </div>
        </div>

        <div class="box-row">
          <div class="box">
            <div style="font-weight: bold; margin-bottom: 6px; color: #d6336c;">Billed & Shipped To:</div>
            <div><strong>${order.customer.fullName}</strong></div>
            <div>Phone: ${order.customer.phone}</div>
            <div>${order.customer.address}</div>
            <div>${order.customer.city} – ${order.customer.pincode}</div>
          </div>
          <div class="box">
            <div style="font-weight: bold; margin-bottom: 6px; color: #d6336c;">Payment Summary:</div>
            <div>Method: <strong>${order.customer.paymentMethod}</strong></div>
            ${order.utrId ? `<div>UPI UTR Ref: <strong>${order.utrId}</strong></div>` : ''}
            <div>Seller: MyBouquet Crafts India</div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Craft Item</th>
              <th style="text-align: center;">Qty</th>
              <th style="text-align: right;">Price</th>
              <th style="text-align: right;">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${itemsRows}
          </tbody>
        </table>

        <div class="totals">
          <div><span>Subtotal:</span><span>₹${subtotal}</span></div>
          <div><span>Shipping:</span><span>${shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div>
          <div class="grand"><span>Total Paid:</span><span>₹${order.total}</span></div>
        </div>

        <div class="footer">
          Thank you for supporting 100% handmade wool crafts! Each piece is crafted with care.<br/>
          For queries, contact care@mybouquet.in
        </div>

        <script>
          window.onload = function() { window.print(); };
        </script>
      </body>
    </html>
  `;

  const printWindow = window.open('', '_blank', 'width=850,height=700');
  if (printWindow) {
    printWindow.document.open();
    printWindow.document.write(invoiceHtml);
    printWindow.document.close();
  }
};