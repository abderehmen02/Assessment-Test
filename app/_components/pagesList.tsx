import { pages } from "../config/main";
import { PageItem } from "./pageItem";

export const PagesList = () => {
  return (
    <>
      {pages.map((pageInfo) => (
        <PageItem key={pageInfo.id} {...pageInfo} />
      ))}
    </>
  );
};
