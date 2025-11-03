"use client";
import { PrimarySelectInput } from "@/components/inputs";
import { useSelectedPages } from "@/store/pages";
import React, { useMemo } from "react";
import { PageInfo } from "../config/main";

export const PageItem: React.FC<PageInfo> = ({ id, name }) => {
  const { selectedPages, setSelectedPages } = useSelectedPages();

  // memorising the other pages state in order not to do that for each render
  const otherSelectedPages = useMemo(() => {
    return selectedPages.filter((page) => page !== id);
  }, [selectedPages]);

  // a function to add select or deselect the page when the user click the select icon
  const togglePage = (val: boolean) => {
    if (val === true) {
      setSelectedPages([...otherSelectedPages, id]);
    } else {
      setSelectedPages([...otherSelectedPages]);
    }
  };
  return (
    <div className="pagesListItemLayout">
      <p className="pagesListItemText">{name}</p>
      <PrimarySelectInput
        isSelected={selectedPages.includes(id)}
        setIsSelected={togglePage}
      />
    </div>
  );
};
