import { useState } from "react";
import { AllPages } from "./allPages";
import { Seperator } from "@/components/seperator";
import { PageItem } from "./pageItem";
import { pages } from "../config/main";

export const PageContent = () => {
  const [selectedPages, setSelectedPages] = useState<string[]>([]);
  <div className="pageContentLayout">
    <AllPages
      selectedPages={selectedPages}
      setSelectedPages={setSelectedPages}
    />
    <Seperator />
    {pages.map((pageInfo) => (
      <PageItem {...pageInfo} />
    ))}
    <Seperator />
    <button className="primaryBtn">Done</button>
  </div>;
};
