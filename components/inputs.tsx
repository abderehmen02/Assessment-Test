import { cn } from "@/utils/tailwind";

// types config
interface SelectInputProps {
  isSelected: boolean;
  setIsSelected: (newVal: boolean) => void;
}

// components
export const PrimarySelectInput: React.FC<SelectInputProps> = ({
  isSelected,
  setIsSelected,
}) => {
  return (
    <>
      {isSelected ? (
        <div
          className={cn("primarySelectInput enabeledPrimarySelectInput")}
          onClick={() => setIsSelected(false)}
        >
          <svg
            className="selectedIcon"
            width="17"
            height="13"
            viewBox="0 0 17 13"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.500008 6.572L6.0488 11.5072C6.06926 11.5254 6.10056 11.5237 6.11899 11.5035L16.14 0.5"
              className="selectedIconPath"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ) : (
        <div
          className={cn("primarySelectInput disabeledPrimarySelectInput")}
          onClick={() => setIsSelected(true)}
        >
          <svg
            className="selectedIcon"
            width="17"
            height="13"
            viewBox="0 0 17 13"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.500008 6.572L6.0488 11.5072C6.06926 11.5254 6.10056 11.5237 6.11899 11.5035L16.14 0.5"
              className="selectedIconPath"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}
    </>
  );
};
