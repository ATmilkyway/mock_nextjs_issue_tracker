import { Button, Link } from "@radix-ui/themes";

const IssuesActions = () => {
  return (
    <div className="mb-5">
      <Button asChild>
        <Link href="/issues/new">New Issues</Link>
      </Button>
    </div>
  );
};

export default IssuesActions;
