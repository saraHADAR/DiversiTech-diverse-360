import React from "react";
import { useFormContext } from "react-hook-form";
import UserMultiSelectList from "./UserMultiSelectList";

const ForumPermissionsSelector: React.FC = () => {
  const { watch, setValue } = useFormContext();

  const accessType = watch("accessType");
  const allowedUserIds = watch("allowedUserIds");

  const handleUsersChange = (newUsers: string[]) => {
    setValue("allowedUserIds", newUsers, { shouldValidate: true, shouldDirty: true });
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: "12px", borderRadius: "8px" }}>
      <p>בחר סוג גישה:</p>

      <label>
        <input
          type="radio"
          value="public"
          {...useFormContext().register("accessType")}
          checked={accessType === "public"}
        />
        ציבורי
      </label>

      <label>
        <input
          type="radio"
          value="specificUsers"
          {...useFormContext().register("accessType")}
          checked={accessType === "specificUsers"}
        />
        משתמשים ספציפיים
      </label>

      <label>
        <input
          type="radio"
          value="academicCycle"
          {...useFormContext().register("accessType")}
          checked={accessType === "academicCycle"}
        />
        מחזור לימודים
      </label>

      {accessType === "specificUsers" && (
        <div style={{ marginTop: "10px" }}>
          <UserMultiSelectList selectedUsers={allowedUserIds} onChange={handleUsersChange} />
        </div>
      )}
    </div>
  );
};

export default ForumPermissionsSelector;
