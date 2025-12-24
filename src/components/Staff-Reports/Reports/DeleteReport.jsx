import React from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AlertTriangle, Trash2, Loader2 } from "lucide-react";
import { useState } from "react";
import { useAxios } from "@/hooks/useAxios";
import toast from "react-hot-toast";

export default function DeleteReport({ data, refetch }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const axios = useAxios();

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await axios.delete(`daily-reports/${data.id}`);
      if (
        response.status === 400 ||
        response.status === 401 ||
        response.status === 403 ||
        response.status === 404 ||
        response.status === 500
      ) {
        toast(response.data?.error?.message);
        return;
      }
      toast("تم حذف التقرير");
      refetch();
      setIsOpen(false);
    } catch {
      toast("حدث خطأ أثناء حذف المستخدم");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen} dir="rtl">
      <DialogTrigger asChild>
        <Button variant="outline">
          <Trash2 />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px] gap-6">
        {/* Header */}
        <DialogHeader className="space-y-3 text-right" dir="rtl">
          <div className="mx-auto w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
            <AlertTriangle className="h-6 w-6 text-destructive" />
          </div>

          <DialogTitle className="text-xl font-bold text-center">
            تأكيد الحذف
          </DialogTitle>

          <DialogDescription className="text-base text-muted-foreground text-center">
            <span className="font-semibold text-foreground mt-3 inline-block underline">
              {data?.user?.fullName}
            </span>
            <br />
            <span className="font-semibold text-foreground mt-3 inline-block underline">
              {data?.department?.name}
            </span>
            <br />
            <br />
            هل أنت متأكد من رغبتك في حذف هذا التقرير
          </DialogDescription>
        </DialogHeader>

        {/* Footer */}
        <DialogFooter className="gap-2 sm:gap-2 text-right">
          <div className="flex gap-2 w-full sm:w-full">
            <DialogClose asChild>
              <Button
                variant="outline"
                className="flex-1"
                disabled={isDeleting}
              >
                إلغاء
              </Button>
            </DialogClose>

            <Button
              onClick={handleDelete}
              variant="destructive"
              className="flex-1 gap-2"
              disabled={isDeleting}
            >
              {isDeleting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  جاري الحذف...
                </>
              ) : (
                <>
                  <Trash2 className="h-4 w-4" />
                  حذف الطلب
                </>
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
