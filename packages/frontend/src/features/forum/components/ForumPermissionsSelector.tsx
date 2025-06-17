import { useEffect } from "react";
import { useFormContext, Controller } from "react-hook-form";

type AccessOption = "public" | "specificUsers" | "academicCycle";

export default function ForumPermissionsSelector() {
  const { watch, setValue, control } = useFormContext();
  const accessType = watch("accessType") as AccessOption;

  useEffect(() => {
    if (accessType === "public") {
      setValue("isPublic", true);
      setValue("allowedUserIds", []);
      setValue("academicCycleId", "");
    } else if (accessType === "specificUsers") {
      setValue("isPublic", false);
      setValue("academicCycleId", "");
    } else if (accessType === "academicCycle") {
      setValue("isPublic", false);
      setValue("allowedUserIds", []);
    }
  }, [accessType, setValue]);

  return (
    <>
      <label>
        סוג הרשאה:
        <Controller
          name="accessType"
          control={control}
          defaultValue="public"
          render={({ field }) => (
            <select {...field}>
              <option value="public">ציבורי</option>
              <option value="specificUsers">משתמשים ספציפיים</option>
              <option value="academicCycle">מחזור לימודים</option>
            </select>
          )}
        />
      </label>

      {accessType === "specificUsers" && (
        <label>
          מזהי משתמשים מורשים (מופרדים בפסיקים):
          <Controller
            name="allowedUserIds"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                onChange={(e) =>
                  field.onChange(
                    e.target.value
                      .split(",")
                      .map((id: string) => id.trim())
                      .filter(Boolean)
                  )
                }
              />
            )}
          />
        </label>
      )}

      {accessType === "academicCycle" && (
        <p>🛈 ההרשאה תינתן אוטומטית למחזור של המשתמש שפתח את הצ'אט</p>
      )}
    </>
  );
}
