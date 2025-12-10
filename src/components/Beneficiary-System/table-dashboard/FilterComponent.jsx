import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "../../ui/select";
import { Search, X } from "lucide-react";
import { Input } from "../../ui/input";
import { Button } from "../../ui/button";
import React from "react";

function FilterComponent({
  search,
  setSearch,
  ministryId,
  setMinistryId,
  entityId,
  setEntityId,
  ministries = [],
  entities = [],
  onClearFilters,
}) {
  // التحقق من وجود فلاتر نشطة
  const hasActiveFilters =
    search !== "" || ministryId !== "all" || entityId !== "all";

  return (
    <div>
      <div className="space-y-4">
        {/* Search Input */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="relative w-full">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="ابحث بالاسم أو رقم الهاتف..."
              className="pr-10 h-11"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="w-full sm:w-64">
            <Select value={ministryId} onValueChange={setMinistryId}>
              <SelectTrigger className="h-11">
                <SelectValue placeholder="فلترة الوزارات" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الوزارات</SelectItem>
                {ministries.map((ministry) => (
                  <SelectItem key={ministry.id} value={ministry.id}>
                    {ministry.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="w-full sm:w-64">
            <Select value={entityId} onValueChange={setEntityId}>
              <SelectTrigger className="h-11">
                <SelectValue placeholder="فلترة التشكيل" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع التشكيلات</SelectItem>
                {entities.map((entity) => (
                  <SelectItem key={entity.id} value={entity.id}>
                    {entity.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {hasActiveFilters && (
            <Button
              variant="outline"
              className="h-11 gap-2"
              onClick={onClearFilters}
            >
              <X className="h-4 w-4" />
              مسح الفلاتر
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default FilterComponent;
