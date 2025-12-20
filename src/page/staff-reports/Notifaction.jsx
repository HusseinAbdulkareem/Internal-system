import { useContext, useState } from "react";
import { Button } from "@/components/ui/button";
import SentNotification from "@/components/Notifcaions/SentNotification";
import GetAllNotification from "@/components/Notifcaions/GetAllNotification";
import { Context } from "@/hooks/Context";

function Notifaction() {
  const [activeTab, setActiveTab] = useState(0);
  const { userType, UserInfo } = useContext(Context);

  return (
    <div className="min-h-screen p-2 sm:p-4 lg:p-6">
      <div className="max-w-9xl mx-auto">
        {/* Tabs Header */}
        <div className="flex gap-2 mb-6">
          {(userType === "Super Admin" ||
            userType === "Admin" ||
            UserInfo === "Hussein Abdulkareem") && (
            <>
              <Button
                variant={activeTab === 0 ? "default" : "outline"}
                onClick={() => setActiveTab(0)}
                className="text-sm sm:text-base"
              >
                عرض الإشعارات
              </Button>

              <Button
                variant={activeTab === 1 ? "default" : "outline"}
                onClick={() => setActiveTab(1)}
                className="text-sm sm:text-base"
              >
                إرسال إشعار
              </Button>
            </>
          )}
        </div>

        <div>
          {activeTab === 0 && (
            <div>
              <GetAllNotification />
            </div>
          )}

          {(userType === "Super Admin" ||
            userType === "Admin" ||
            UserInfo === "Hussein Abdulkareem") &&
            activeTab === 1 && (
              <div>
                <SentNotification />
              </div>
            )}
        </div>
      </div>
    </div>
  );
}

export default Notifaction;
