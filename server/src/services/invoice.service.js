import PDFDocument from "pdfkit";

const generateInvoice = (order, res) => {
  const doc = new PDFDocument({
    size: "A4",
    margin: 50,
  });

  const invoiceNumber = `INV-${order._id
    .toString()
    .slice(-8)
    .toUpperCase()}`;

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=${invoiceNumber}.pdf`
  );

  doc.pipe(res);

  /* ---------------- Company ---------------- */

  doc
    .fontSize(24)
    .fillColor("#1E352B")
    .text("SMART KITCHEN", {
      align: "center",
    });

  doc
    .fontSize(11)
    .fillColor("#555")
    .text("Smart Appliances & Chef-Grade Cookware", {
      align: "center",
    });

  doc.moveDown(2);

  /* ---------------- Invoice Info ---------------- */

  doc
    .fontSize(18)
    .fillColor("#000")
    .text("INVOICE");

  doc.moveDown(0.5);

  doc.fontSize(11);

  doc.text(`Invoice No : ${invoiceNumber}`);

  doc.text(
    `Order No : ${order.orderNumber || order._id}`
  );

  doc.text(
    `Date : ${new Date(
      order.createdAt
    ).toLocaleDateString()}`
  );

  doc.text(
    `Payment : ${order.paymentMethod}`
  );

  doc.text(
    `Status : ${order.paymentStatus}`
  );

  doc.moveDown();

  /* ---------------- Customer ---------------- */

  doc
    .fontSize(15)
    .text("Billing Address");

  doc.moveDown(0.5);

  doc.fontSize(11);

  doc.text(order.shippingAddress.name);

  doc.text(order.shippingAddress.phone);

  if (order.shippingAddress.email)
    doc.text(order.shippingAddress.email);

  doc.text(order.shippingAddress.address);

  if (order.shippingAddress.landmark)
    doc.text(order.shippingAddress.landmark);

  doc.text(
    `${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.pincode}`
  );

  doc.moveDown(2);

  /* ---------------- Table Header ---------------- */

  const startY = doc.y;

  doc
    .fontSize(11)
    .fillColor("#000");

  doc.text("Product", 50, startY);

  doc.text("Qty", 310, startY);

  doc.text("Price", 360, startY);

  doc.text("Total", 460, startY);

  doc.moveTo(50, startY + 20)
    .lineTo(550, startY + 20)
    .stroke();

  let y = startY + 30;

  /* ---------------- Items ---------------- */

  order.items.forEach((item) => {
    const name =
      item.product?.name || item.name;

    doc.text(name, 50, y, {
      width: 240,
    });

    doc.text(
      item.quantity.toString(),
      315,
      y
    );

    doc.text(
      `₹${item.price}`,
      360,
      y
    );

    doc.text(
      `₹${item.subtotal}`,
      460,
      y
    );

    y += 30;
  });

  doc.moveTo(50, y)
    .lineTo(550, y)
    .stroke();

  y += 20;

  /* ---------------- Totals ---------------- */

  doc.text(
    `Subtotal : ₹${order.subtotal}`,
    360,
    y
  );

  y += 20;

  doc.text(
    `Shipping : ${
      order.shippingCharge === 0
        ? "FREE"
        : `₹${order.shippingCharge}`
    }`,
    360,
    y
  );

  y += 20;

  doc
    .font("Helvetica-Bold")
    .text(
      `Grand Total : ₹${order.total}`,
      360,
      y
    );

  doc.moveDown(4);

  /* ---------------- Footer ---------------- */

  doc
    .font("Helvetica")
    .fontSize(10)
    .fillColor("#777")
    .text(
      "Thank you for shopping with Smart Kitchen.",
      {
        align: "center",
      }
    );

  doc.text(
    "www.smartkitchen.in",
    {
      align: "center",
    }
  );

  doc.end();
};

export default generateInvoice;