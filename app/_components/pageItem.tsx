import { PrimarySelectInput } from "@/components/inputs";
import { useSelectedPages } from "@/store/pages";
import React, { useMemo } from "react";
import { PageInfo } from "../config/main";

export const PageItem: React.FC<PageInfo> = ({ id, name }) => {
  const { selectedPages, setSelectedPages } = useSelectedPages();
  const otherSelectedPages = useMemo(() => {
    return selectedPages.filter((page) => page !== id);
  }, [selectedPages]);
  const togglePage = (val: boolean) => {
    if (val === true) {
      setSelectedPages([...otherSelectedPages, id]);
    } else {
      setSelectedPages([...otherSelectedPages, id]);
    }
  };
  return (
    <div className="pagesListItemLayout">
      <p className="pagesListItemText">All pages</p>
      <PrimarySelectInput
        isSelected={selectedPages.includes(id)}
        setIsSelected={togglePage}
      />
    </div>
  );
};
