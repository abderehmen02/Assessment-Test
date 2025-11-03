import { PrimarySelectInput } from "@/components/inputs";
import React, { Dispatch, SetStateAction } from "react";
import { pages } from "../config/main";

interface AllPagesProps {
  setSelectedPages: Dispatch<SetStateAction<string[]>>;
  selectedPages: string[];
}

export const AllPages: React.FC<AllPagesProps> = ({
  selectedPages,
  setSelectedPages,
}) => {
  const toggleAllPages = (val: boolean) => {
    // in case the user wants to select all the pages
    if (val === true) {
      setSelectedPages(pages.map((page) => page.id));
    }
    // in case the user wants to disable all the pages
    else {
      setSelectedPages([]);
    }
  };
  return (
    <div className="pagesListItemLayout">
      <p className="pagesListItemText">All pages</p>
      <PrimarySelectInput
        isSelected={selectedPages.length === pages.length}
        setIsSelected={toggleAllPages}
      />
    </div>
  );
};
