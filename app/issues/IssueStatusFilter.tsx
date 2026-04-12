"use client";
import { Status } from "@/app/generated/prisma/enums";
import { Select } from "@radix-ui/themes";
import { useRouter, useSearchParams } from "next/navigation";

type StatusFilterValue = Status | "ALL";

const statuses: { label: string; value: StatusFilterValue }[] = [
  { label: "All", value: "ALL" },
  { label: "Open", value: "OPEN" },
  { label: "In Progress", value: "IN_PROGRESS" },
  { label: "Closed", value: "CLOSED" },
];
const IssueStatusFilter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  return (
    <Select.Root
      onValueChange={(status) => {
        const params = new URLSearchParams(searchParams);

        if (status === "ALL") {
          params.delete("status");
        } else {
          params.set("status", status);
        }

        const query = params.toString() ? `?${params.toString()}` : "";
        router.push("/issues" + query);
      }}
    >
      <Select.Trigger placeholder="Filter by status"></Select.Trigger>
      <Select.Content>
        {statuses.map((status) => (
          <Select.Item key={status.label} value={status.value}>
            {status.label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
};

export default IssueStatusFilter;
