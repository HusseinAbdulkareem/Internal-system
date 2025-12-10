// import toast from "react-hot-toast";

// //  Post
// export function handlePostStatus(
//   response,
//   refetch,
//   onSuccessMsg = "تمت الإضافة بنجاح"
// ) {
//   if ([200, 201].includes(response.status)) {
//     toast.loading(onSuccessMsg);
//     if (refetch) refetch();
//     return true;
//   } else if (response.status === 400) {
//     toast("البيانات المدخلة غير صحيحة");
//     return false;
//   } else if (response.status === 404) {
//     toast("العنصر غير موجود");
//     return false;
//   } else if (response.status === 403) {
//     toast("غير مصرح لك بتنفيذ عملية الإضافة");
//     return false;
//   } else if (response.status === 500) {
//     toast("خطأ في الخادم أثناء الإضافة، حاول لاحقاً");
//     return false;
//   } else {
//     toast("حدث خطأ غير متوقع أثناء الإضافة");
//     return false;
//   }
// }

// // Update
// export function handlePutStatus(
//   response,
//   refetch,
//   onSuccessMsg = "تم التحديث بنجاح"
// ) {
//   if ([200, 201].includes(response.status)) {
//     toast.loading(onSuccessMsg);
//     if (refetch) refetch();
//     return true;
//   } else if (response.status === 400) {
//     toast("البيانات المدخلة غير صحيحة");
//     return false;
//   } else if (response.status === 404) {
//     toast("العنصر المراد تحديثه غير موجود");
//     return false;
//   } else if (response.status === 403) {
//     toast("غير مصرح لك بتنفيذ عملية التحديث");
//     return false;
//   } else if (response.status === 500) {
//     toast("خطأ في الخادم أثناء التحديث، حاول لاحقاً");
//     return false;
//   } else {
//     toast("حدث خطأ غير متوقع أثناء التحديث");
//     return false;
//   }
// }

// // Delete
// export function handleDeleteStatus(
//   response,
//   refetch,
//   onSuccessMsg = "تم الحذف بنجاح"
// ) {
//   if ([200, 201, 204].includes(response.status)) {
//     toast.loading(onSuccessMsg);
//     if (refetch) refetch();
//     return true;
//   } else if (response.status === 404) {
//     toast("العنصر المراد حذفه غير موجود");
//     return false;
//   } else if (response.status === 403) {
//     toast("غير مصرح لك بتنفيذ عملية الحذف");
//     return false;
//   } else if (response.status === 500) {
//     toast("خطأ في الخادم أثناء الحذف، حاول لاحقاً");
//     return false;
//   } else {
//     toast("حدث خطأ غير متوقع أثناء الحذف");
//     return false;
//   }
// }

import toast from "react-hot-toast";

// ترجمة رسائل الأخطاء الشائعة من الإنجليزية للعربية
function translateErrorMessage(message) {
  if (!message) return message;

  // تنظيف الرسالة: إزالة علامات التنصيص والفراغات الزائدة
  const cleanMessage = message.replace(/"/g, "").trim();

  const translations = {
    "Sample ID already exists": "رمز العينة موجود مسبقاً",
    "Lab not found": "المختبر غير موجود",
    "Invalid credentials": "بيانات الدخول غير صحيحة",
    "User not found": "المستخدم غير موجود",
    Unauthorized: "غير مصرح لك",
    Forbidden: "ممنوع الوصول",
    "Internal server error": "خطأ في الخادم",
    "Network error": "خطأ في الاتصال بالشبكة",
    "labName is not allowed": "اسم المختبر غير مسموح",
    "manager is required": "المسؤول مطلوب",
    "sampleId is not allowed to be empty":
      "لا يجوز أن يكون اسم العينة والمختبر فارغًا",
    "Cannot delete lab with existing samples":
      "لا يمكن حذف المختبر الذي يحتوي على عينات موجودة",
  };

  return translations[cleanMessage] || message;
}

//  Post
export function handlePostStatus(
  response,
  refetch,
  onSuccessMsg = "تمت الإضافة بنجاح"
) {
  if ([200, 201].includes(response.status)) {
    toast(onSuccessMsg);
    if (refetch) refetch();
    return true;
  } else if (response.status === 400) {
    const backendMsg = response.data?.message || "البيانات المدخلة غير صحيحة";
    const errorMsg = translateErrorMessage(backendMsg);
    toast(errorMsg);
    return false;
  } else if (response.status === 404) {
    const backendMsg = response.data?.message || "العنصر غير موجود";
    const errorMsg = translateErrorMessage(backendMsg);
    toast(errorMsg);
    return false;
  } else if (response.status === 403) {
    const backendMsg =
      response.data?.message || "غير مصرح لك بتنفيذ عملية الإضافة";
    const errorMsg = translateErrorMessage(backendMsg);
    toast(errorMsg);
    return false;
  } else if (response.status === 500) {
    const backendMsg =
      response.data?.message || "خطأ في الخادم أثناء الإضافة، حاول لاحقاً";
    const errorMsg = translateErrorMessage(backendMsg);
    toast(errorMsg);
    return false;
  } else {
    const backendMsg =
      response.data?.message || "حدث خطأ غير متوقع أثناء الإضافة";
    const errorMsg = translateErrorMessage(backendMsg);
    toast(errorMsg);
    return false;
  }
}

// Update
export function handlePutStatus(
  response,
  refetch,
  onSuccessMsg = "تم التحديث بنجاح"
) {
  if ([200, 201].includes(response.status)) {
    toast(onSuccessMsg);
    if (refetch) refetch();
    return true;
  } else if (response.status === 400) {
    const backendMsg = response.data?.message || "البيانات المدخلة غير صحيحة";
    const errorMsg = translateErrorMessage(backendMsg);
    toast(errorMsg);
    return false;
  } else if (response.status === 404) {
    const backendMsg =
      response.data?.message || "العنصر المراد تحديثه غير موجود";
    const errorMsg = translateErrorMessage(backendMsg);
    toast(errorMsg);
    return false;
  } else if (response.status === 403) {
    const backendMsg =
      response.data?.message || "غير مصرح لك بتنفيذ عملية التحديث";
    const errorMsg = translateErrorMessage(backendMsg);
    toast(errorMsg);
    return false;
  } else if (response.status === 500) {
    const backendMsg =
      response.data?.message || "خطأ في الخادم أثناء التحديث، حاول لاحقاً";
    const errorMsg = translateErrorMessage(backendMsg);
    toast(errorMsg);
    return false;
  } else {
    const backendMsg =
      response.data?.message || "حدث خطأ غير متوقع أثناء التحديث";
    const errorMsg = translateErrorMessage(backendMsg);
    toast(errorMsg);
    return false;
  }
}

// Delete
export function handleDeleteStatus(
  response,
  refetch,
  onSuccessMsg = "تم الحذف بنجاح"
) {
  if ([200, 201, 204].includes(response.status)) {
    toast(onSuccessMsg);
    if (refetch) refetch();
    return true;
  } else if (response.status === 404) {
    const backendMsg = response.data?.message || "العنصر المراد حذفه غير موجود";
    const errorMsg = translateErrorMessage(backendMsg);
    toast(errorMsg);
    return false;
  } else if (response.status === 403) {
    const backendMsg =
      response.data?.message || "غير مصرح لك بتنفيذ عملية الحذف";
    const errorMsg = translateErrorMessage(backendMsg);
    toast(errorMsg);
    return false;
  } else if (response.status === 500) {
    const backendMsg =
      response.data?.message || "خطأ في الخادم أثناء الحذف، حاول لاحقاً";
    const errorMsg = translateErrorMessage(backendMsg);
    toast(errorMsg);
    return false;
  } else {
    const backendMsg =
      response.data?.message || "حدث خطأ غير متوقع أثناء الحذف";
    const errorMsg = translateErrorMessage(backendMsg);
    toast(errorMsg);
    return false;
  }
}
