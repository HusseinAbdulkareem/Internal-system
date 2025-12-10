import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { GetUserById } from "@/api/route";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Calendar,
  Shield,
} from "lucide-react";
import LoadingScreen from "@/components/ui/LoadingScreen";

function Portfolio() {
  const { userId } = useParams();
  const configQuery = GetUserById(userId);
  const { data: userData, isLoading, isError } = useQuery(configQuery);

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("ar-IQ", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="p-12 text-center">
        <LoadingScreen />
      </div>
    );
  }
  if (isError || !userData) {
    return (
      <div className="p-12 text-center text-red-600">
        حدث خطأ أثناء جلب البيانات.
      </div>
    );
  }

  return (
    <div className="p-12">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header Card */}
        <Card className="bg-gradient-to-r border-0 shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-3xl font-bold mb-2">
                  {userData.fullName}
                </CardTitle>
                <CardDescription className="text-lg">
                  @{userData.username}
                </CardDescription>
              </div>
              <Badge
                variant={userData.isActive ? "default" : "secondary"}
                className="bg-green-500 text-white px-4 py-1 text-sm"
              >
                {userData.isActive ? "نشط" : "غير نشط"}
              </Badge>
            </div>
          </CardHeader>
        </Card>

        {/* Main Info Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Personal Information */}
          <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <User className="w-5 h-5 text-blue-600" />
                المعلومات الشخصية
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">البريد الإلكتروني</p>
                  <p className="font-medium">{userData.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">رقم الهاتف</p>
                  <p className="font-medium">{userData.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">العنوان</p>
                  <p className="font-medium">
                    {userData.address || "العنوان غير متوفر"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">العمر</p>
                  <p className="font-medium">{userData.age} سنة</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">الجنس</p>
                  <p className="font-medium">
                    {userData.gender === "male" ? "ذكر" : "أنثى"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Professional Information */}
          <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Briefcase className="w-5 h-5 text-blue-600" />
                المعلومات المهنية
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Briefcase className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">المسمى الوظيفي</p>
                  <p className="font-medium">{userData.jobTitle}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <GraduationCap className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">التخصص</p>
                  <p className="font-medium">{userData.graduation}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">تاريخ الإنشاء</p>
                  <p className="font-medium">
                    {formatDate(userData.createdAt)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">آخر تحديث</p>
                  <p className="font-medium">
                    {formatDate(userData.updatedAt)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Roles & Departments */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Roles */}
          <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Shield className="w-5 h-5 text-blue-600" />
                الأدوار
              </CardTitle>
            </CardHeader>
            <CardContent>
              {(userData.userRoles || []).map((userRole) => (
                <div key={userRole.id} className="p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-lg">{userRole.role?.name}</h3>
                    <Badge className="">{userRole.role?.id}</Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    {userRole.role?.description}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Departments */}
          <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Briefcase className="w-5 h-5 " />
                الأقسام
              </CardTitle>
            </CardHeader>
            <CardContent>
              {(userData.userDepartments || []).map((userDept) => (
                <div key={userDept.id} className="p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-lg ">
                      {userDept.department?.name}
                    </h3>
                    <Badge className="">{userDept.department?.id}</Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    {userDept.department?.description}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
