"use client";
import { Issue, User } from "@/app/generated/prisma/client";
import { Select } from "@radix-ui/themes";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Skeleton from "@/app/components/Skeleton";
import toast, { Toaster } from "react-hot-toast";

const AssignSelect = ({ issue }: { issue: Issue }) => {
const { data: users, error, isLoading } = useUser();

if (isLoading) return
<Skeleton height="2" />;
if (error) return null;

const assignIssue = async (userId: string) => {
const assignedUser = users?.find((u) => u.id === userId);
const targetUserId = userId === "unassigned" ? null : userId;

try {
await axios.patch("/api/issues/" + issue.id, {
assignedToUserId: targetUserId,
});

toast.success(
targetUserId ? `Assigned to ${assignedUser?.name}` : "Issue unassigned",
);
} catch (error) {
toast.error("Changes could not be saved");
}
};
return (
<>
    <Select.Root defaultValue={issue.assignedToUserId || "unassigned" } onValueChange={assignIssue}>
        <Select.Trigger placeholder="Assign..." />
        <Select.Content>
            <Select.Group>
                <Select.Label>Suggestions</Select.Label>
                <Select.Item value="unassigned">Unassigned</Select.Item>{" "}
                {users?.map((user) => (
                <Select.Item value={user.id} key={user.id || null}>
                    {user.name}
                </Select.Item>
                ))}
            </Select.Group>
        </Select.Content>
    </Select.Root>
    <Toaster />
</>
);
};

const useUser = () =>
useQuery({
queryKey: ["users"],
queryFn: () => axios.get<User[]>("/api/users").then((res) => res.data),
    staleTime: 60 * 1000,
    retry: 3,
    });

    export default AssignSelect;
