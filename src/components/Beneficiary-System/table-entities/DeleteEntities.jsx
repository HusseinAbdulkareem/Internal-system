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
import { handleDeleteStatus } from "../../../api/apiStatus";
export default function DeleteEntities({ data, refetch }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const axios = useAxios();

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const responsre = await axios.delete(`/entities/${data.id}`);

      const Ok = handleDeleteStatus(responsre, refetch);
      if (Ok) {
        refetch();
        setIsOpen(false);
      }
    } catch (error) {
      if (error.response) {
        handleDeleteStatus(error.response);
      } else {
        toast("حدث خطأ أثناء الحذف ");
      }
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen} dir="rtl">
      <DialogTrigger asChild>
        عدل
        <Button
          variant="ghost"
          className="flex items-center text-red-600 gap-1 w-full justify-start"
        >
          <Trash2 className="ml-2 h-4 w-4" />
          حذف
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
            <span className="font-semibold text-foreground mt-1 inline-block underline">
              {data.name || "اسم الجهة غير متوفر"}
            </span>
            <br />
            <br />
            هل أنت متأكد من رغبتك في حذف هذه الجهة؟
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
              variant="destructive"
              className="flex-1 gap-2"
              onClick={handleDelete}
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
                  حذف الجهة
                </>
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
