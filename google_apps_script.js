/**
 * ============================================================================
 * BUILDORA — Google Sheets Webhook Engine (نظام الربط السحابي التلقائي)
 * ============================================================================
 * 
 * 1. مقاس الخط 10 (مثل الصفوف السابقة تماماً وبشكل متناسق ومريح للعين).
 * 2. تلوين حالة Paid باللون الأحمر الواضح والمميز (🔴 تم الدفع).
 * 3. إبراز من كتب البيانات وخرج دون دفع بتنبيه فاقع (⚠️ لم يدفع).
 * 4. حساب تلقائي لعدد مرات الشراء للعميل بنفس الإيميل.
 * 5. ضبط عرض الأعمدة لتناسب النص بالكامل دون قص.
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var contents = e.postData.contents;
    var data = JSON.parse(contents);

    // تجهيز الترويسة وضبط الأعمدة
    setupSheetHeadersIfNeeded(sheet);

    // استخراج وتنسيق التاريخ والوقت بتوقيت مصر
    var timeZone = "Africa/Cairo";
    var now = new Date();
    var orderDate = data.date || Utilities.formatDate(now, timeZone, "yyyy/MM/dd");
    var orderTime = data.time || Utilities.formatDate(now, timeZone, "hh:mm:ss a");

    var customerName = data.customerName || data.ownerName || "عميل غير مسجل";
    var projectName  = data.projectName || data.bizName || "لم يُحدد";
    var email        = (data.email || data.ownerEmail || "").trim().toLowerCase();
    var phone        = "'" + (data.phone || data.ownerPhone || ""); // حفظ الصفر الأول
    var os           = data.os || data.targetOs || "Windows";
    var systemName   = data.systemName || "سيستم Buildora";
    
    var systemUrl    = data.systemUrl || "لا يتطلب موقعاً خارجياً (نظام مكتبي/داخلي)";
    var price        = data.price || "4,900 EGP";
    var status       = (data.status || "").toString();
    var licenseKey   = data.licenseKey || "BUILDORA-GEN";

    // حساب عدد مرات الشراء السابقة لهذا الإيميل في الشيت
    var purchaseCount = calculateCustomerPurchases(sheet, email);
    var purchaseFrequencyText = purchaseCount === 1 ? "المرة الأولى (عميل جديد 🌟)" : (purchaseCount + " مرات (عميل مكرر 💎)");

    // ترتيب الصف الجديد
    var newRow = [
      orderDate,               // 1. التاريخ
      orderTime,               // 2. الوقت
      customerName,            // 3. اسم العميل
      projectName,             // 4. اسم المشروع / النشاط
      email,                   // 5. البريد الإلكتروني
      phone,                   // 6. رقم الهاتف / الواتساب
      os,                      // 7. نظام التشغيل (OS)
      systemName,              // 8. اسم ونوع السيستم
      systemUrl,               // 9. رابط موقع السيستم
      price,                   // 10. المبلغ
      status,                  // 11. حالة الدفع والطلب
      licenseKey,              // 12. كود الترخيص
      purchaseFrequencyText    // 13. عدد مرات الشراء بالإيميل
    ];

    // إضافة الصف وتنسيقه بمقاس 10 مثل باقي الصفوف
    sheet.appendRow(newRow);
    var lastRow = sheet.getLastRow();
    formatDataRow(sheet, lastRow, status);
    widenSheetColumns(sheet);

    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Order successfully recorded in Buildora Sheet",
      purchaseCount: purchaseCount
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// حساب عدد مرات تكرار إيميل العميل في الشيت
function calculateCustomerPurchases(sheet, customerEmail) {
  if (!customerEmail) return 1;
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return 1;

  var emailRange = sheet.getRange(2, 5, lastRow - 1, 1).getValues();
  var count = 0;
  for (var i = 0; i < emailRange.length; i++) {
    var existingEmail = (emailRange[i][0] || "").toString().trim().toLowerCase();
    if (existingEmail === customerEmail) {
      count++;
    }
  }
  return count + 1;
}

// دالة ضبط وتوسيع عرض الأعمدة
function widenSheetColumns(sheet) {
  var widths = [
    120, // 1. التاريخ
    120, // 2. الوقت
    180, // 3. اسم العميل
    200, // 4. اسم المشروع
    220, // 5. البريد الإلكتروني
    150, // 6. رقم الهاتف
    120, // 7. نظام التشغيل (OS)
    240, // 8. اسم السيستم
    260, // 9. رابط الموقع
    110, // 10. المبلغ
    220, // 11. حالة الدفع والطلب
    200, // 12. كود الترخيص
    220  // 13. تكرار العميل
  ];

  for (var i = 0; i < widths.length; i++) {
    sheet.setColumnWidth(i + 1, widths[i]);
  }
}

// إعداد وترويسة الشيت
function setupSheetHeadersIfNeeded(sheet) {
  if (sheet.getLastRow() === 0) {
    var headers = [
      "التاريخ",
      "الوقت (مصر)",
      "اسم العميل",
      "اسم المشروع / النشاط",
      "البريد الإلكتروني",
      "رقم الهاتف / الواتساب",
      "نظام التشغيل (OS)",
      "اسم السيستم",
      "رابط موقع السيستم",
      "المبلغ",
      "حالة الدفع والطلب",
      "كود الترخيص",
      "تكرار العميل (عدد مرات الشراء)"
    ];

    sheet.appendRow(headers);
    var headerRange = sheet.getRange(1, 1, 1, headers.length);
    
    headerRange.setBackground("#0b1329")
               .setFontColor("#38bdf8")
               .setFontWeight("bold")
               .setFontSize(11)
               .setHorizontalAlignment("center")
               .setVerticalAlignment("middle")
               .setWrap(true);

    sheet.setRowHeight(1, 40);
    sheet.setFrozenRows(1);
    sheet.setRightToLeft(true);
    widenSheetColumns(sheet);
  }
}

// تنسيق الصفوف بمقاس 10 متناسق تماماً مع باقي الصفوف
function formatDataRow(sheet, rowIdx, status) {
  var rowRange = sheet.getRange(rowIdx, 1, 1, 13);
  rowRange.setFontSize(10) // مقاس 10 مثل باقي الصفوف تماماً
          .setVerticalAlignment("middle")
          .setHorizontalAlignment("center");

  sheet.setRowHeight(rowIdx, 34); // ارتفاع 34 مثل باقي الصفوف

  var statusCell = sheet.getRange(rowIdx, 11);
  var statusText = (status || "").toString();

  // فحص حالة الطلب
  if (statusText.indexOf("Paid") !== -1 || statusText.indexOf("تم الدفع") !== -1 || statusText.indexOf("مكتمل") !== -1) {
    // حالة Paid باللون الأحمر الواضح والمميز
    statusCell.setValue("🔴 تم الدفع والتفعيل (PAID ✅)")
              .setBackground("#fee2e2")
              .setFontColor("#b91c1c")
              .setFontWeight("bold")
              .setFontSize(10);
  } else {
    // حالة العميل الذي كتب البيانات وخرج دون دفع
    statusCell.setValue("⚠️ لم يدفع (كتب البيانات وخرج 🚨)")
              .setBackground("#fef08a")
              .setFontColor("#854d0e")
              .setFontWeight("bold")
              .setFontSize(10);
  }

  // كود الترخيص
  sheet.getRange(rowIdx, 12).setFontFamily("Courier New").setFontWeight("bold").setFontSize(10);

  // تمييز عميل مكرر بلون ذهبي
  var loyaltyCell = sheet.getRange(rowIdx, 13);
  if (loyaltyCell.getValue().toString().indexOf("مكرر") !== -1) {
    loyaltyCell.setBackground("#fef3c7").setFontColor("#92400e").setFontWeight("bold").setFontSize(10);
  }
}

function doGet(e) {
  return ContentService.createTextOutput("Buildora Google Sheets Webhook is Live and Active! 🚀").setMimeType(ContentService.MimeType.TEXT);
}
