import toast from "react-hot-toast";

export function translateErrorMessage(message) {
  if (!message) return message;

  // تنظيف الرسالة: إزالة علامات التنصيص والفراغات الزائدة
  const cleanMessage = message.replace(/"/g, "").trim();

  const translations = {
    "A daily report already exists for this department and date":
      "يوجد بالفعل تقرير يومي لهذا القسم وتاريخه",
    "A daily report already exists for this department and date.":
      "يوجد بالفعل تقرير يومي لهذا القسم وتاريخه",
    "Department cannot be deleted as it has associated daily reports.":
      "لا يمكن حذف القسم لأنه مرتبط بتقارير يومية.",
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
