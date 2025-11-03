import { AllPages } from "./allPages";
import { Seperator } from "@/components/seperator";
import { PageItem } from "./pageItem";
import { pages } from "../config/main";
import { PagesList } from "./pagesList";
import { DoneBtn } from "./doneBtn";

export const PageContent: React.FC = () => {
  return (
    <div className="pageContentLayout">
      <AllPages />
      <Seperator />
      <PagesList />
      <Seperator />
      <DoneBtn />
    </div>
  );
};
