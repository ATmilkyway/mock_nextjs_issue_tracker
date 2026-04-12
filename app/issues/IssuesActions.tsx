import { Button, Flex, Link } from "@radix-ui/themes";
import IssueStatusFilter from "./IssueStatusFilter";

const IssuesActions = () => {
  return (
    <Flex mb="5" justify="between">
      <IssueStatusFilter />
      <Button asChild>
        <Link href="/issues/new">New Issues</Link>
      </Button>
    </Flex>
  );
};

export default IssuesActions;
