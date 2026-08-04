import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Invoice from "./Invoice";

const PrintInvoice = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      window.print();
    }, 600);

    const handleAfterPrint = () => {
      navigate(-1);
    };

    window.addEventListener(
      "afterprint",
      handleAfterPrint
    );

    return () => {
      clearTimeout(timer);

      window.removeEventListener(
        "afterprint",
        handleAfterPrint
      );
    };
  }, [navigate]);

  return (
    <>
      <style>{`
        @page{
          size:A4;
          margin:12mm;
        }

        @media print{

          body{
            background:#fff !important;
          }

          nav,
          aside,
          header,
          footer,
          .no-print{
            display:none !important;
          }

          .print\\:hidden{
            display:none !important;
          }

          .print\\:block{
            display:block !important;
          }

          .print\\:p-0{
            padding:0 !important;
          }

          .print\\:rounded-none{
            border-radius:0 !important;
          }

          .print\\:max-w-none{
            max-width:100% !important;
          }

          img{
            page-break-inside:avoid;
          }

          table{
            page-break-inside:auto;
          }

          tr{
            page-break-inside:avoid;
            page-break-after:auto;
          }

          thead{
            display:table-header-group;
          }

          tfoot{
            display:table-footer-group;
          }
        }
      `}</style>

      <Invoice />
    </>
  );
};

export default PrintInvoice;