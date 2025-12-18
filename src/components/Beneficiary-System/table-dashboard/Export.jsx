import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAxios } from "@/hooks/useAxios";

function Export({ data, disabled = false, refetch }) {
  const axios = useAxios();
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    try {
      await axios.post("contacts/beneficiary-contacts/import", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("تم رفع الملف بنجاح!");
      refetch();
    } catch {
      alert("حدث خطأ أثناء رفع الملف!");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };
  const [isExporting, setIsExporting] = useState(false);

  const prepareData = () => {
    if (!data || data.length === 0) return [];

    return data.map((contact, index) => ({
      التسلسل: index + 1,
      "اسم الشخص": contact.responsiblePerson || " لا يوجد اسم ",
      "اسم الوزارة": contact.ministry?.name || " لا توجد وزارة ",
      "رقم الهاتف 1": contact.phone1 || " لا يوجد رقم ",
      "رقم الهاتف 2": contact.phone2 || " لا يوجد رقم ثانوي ",
      "البريد الإلكتروني": contact.email || " لا يوجد بريد ",
      التشكيل: contact.entity?.name || " لا يوجد تشكيل ",
      القسم: contact.departmentName || "  لا يوجد قسم  ",
      الشركة: contact.companyName || " لا توجد شركة ",
    }));
  };

  const handlePrint = async () => {
    setIsExporting(true);
    try {
      const exportData = prepareData();
      if (exportData.length === 0) return;

      const printWindow = window.open("", "_blank");
      printWindow.document.write(`
        <!DOCTYPE html>
        <html dir="rtl">
        <head>
          <meta charset="UTF-8">
          <title>تقرير الجهات المستفيدة</title>
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            body {
              font-family: 'Arial', sans-serif;
              padding: 30px;
              direction: rtl;
              background: white;
              color: #000;
            }
            .header {
              text-align: center;
              margin-bottom: 30px;
              border-bottom: 2px solid #000;
              padding-bottom: 15px;
            }
            h1 {
              color: #000;
              font-size: 28px;
              margin-bottom: 10px;
              font-weight: bold;
            }
            .date {
              color: #333;
              font-size: 13px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 20px;
            }
            th {
              background-color: #f5f5f5;
              color: #000;
              padding: 12px 8px;
              text-align: center;
              border: 1px solid #000;
              font-size: 13px;
              font-weight: bold;
            }
            td {
              padding: 10px 8px;
              text-align: center;
              border: 1px solid #000;
              font-size: 12px;
              color: #000;
            }
            tr:nth-child(even) {
              background-color: #fafafa;
            }
            .footer {
              margin-top: 30px;
              text-align: center;
              color: #333;
              font-size: 12px;
              padding-top: 15px;
              border-top: 2px solid #000;
              font-weight: bold;
            }
            @media print {
              body {
                padding: 15px;
              }
              .header {
                margin-bottom: 20px;
              }
              @page {
                margin: 1cm;
              }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>تقرير الجهات المستفيدة</h1>
            <div class="date">تاريخ الطباعة: ${new Date().toLocaleDateString(
              "ar-IQ",
              {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              }
            )} - ${new Date().toLocaleTimeString("ar-IQ")}</div>
          </div>
          <table>
            <thead>
              <tr>
                ${Object.keys(exportData[0])
                  .map((key) => `<th>${key}</th>`)
                  .join("")}
              </tr>
            </thead>
            <tbody>
              ${exportData
                .map(
                  (row) =>
                    `<tr>${Object.values(row)
                      .map((val) => `<td>${val}</td>`)
                      .join("")}</tr>`
                )
                .join("")}
            </tbody>
          </table>
          <div class="footer">
            <p>إجمالي السجلات: ${exportData.length} سجل</p>
          </div>
        </body>
        </html>
      `);
      printWindow.document.close();
      setTimeout(() => {
        printWindow.print();
      }, 250);
    } catch (error) {
      console.error("خطأ في الطباعة:", error);
    } finally {
      setIsExporting(false);
    }
  };

  const totalRecords = data?.length || 0;
  const isEmpty = totalRecords === 0;

  return (
    <div className="flex items-center gap-3 flex-wrap">
      {/* زر رفع ملف إكسل */}
      <label className="flex items-center gap-2 cursor-pointer px-4 py-2 rounded border ">
        <input
          type="file"
          accept=".xlsx,.xls"
          style={{ display: "none" }}
          onChange={handleFileUpload}
          disabled={isUploading}
        />
        <span className="font-medium text-sm">
          {isUploading ? "جاري الرفع..." : "رفع ملف إكسل"}
        </span>
      </label>

      {/*  تصدير اكسل */}
      {/* <Button
        disabled={disabled || isEmpty || isExporting}
        className="p-4"
        variant="outline"
      >
        {isExporting ? "جاري التصدير..." : "تصدير Excel"}
      </Button> */}

      {/* زر الطباعة */}
      <Button
        variant="outline"
        className="p-4"
        onClick={handlePrint}
        disabled={disabled || isEmpty || isExporting}
      >
        طباعة التقرير
      </Button>
    </div>
  );
}

export default Export;
