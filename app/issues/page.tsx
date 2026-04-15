import prisma from "@/prisma/client";
import { Table } from "@radix-ui/themes";
import { IssueStatusBadge } from "../components/";
import Link from "next/link";
import IssuesActions from "./IssuesActions";
import { Status } from "../generated/prisma/enums";
import { Issue } from "../generated/prisma/client";
import { ArrowUpIcon } from "@radix-ui/react-icons";
// import delay from "delay";

const columns: { label: string; value: keyof Issue; className?: string }[] = [
  { label: "Issue", value: "title" },
  { label: "Status", value: "status", className: "hidden md:table-cell" },
  { label: "Created", value: "createdAt", className: "hidden md:table-cell" },
];
interface SearchProps {
  searchParams: Promise<{ status: Status; orderBy: keyof Issue }>;
}

const IssuesPage = async ({ searchParams }: SearchProps) => {
  // await delay(4000);
  // const resolvedParams = await searchParams;
  // const status = resolvedParams.status;
  // console.log("Current Status:", status);
  //  const status = (await searchParams).status
  const { status: rawStatus, orderBy } = await searchParams;
  const statuses = Object.values(Status);
  const status = statuses.includes(rawStatus) ? rawStatus : undefined;
  const issues = await prisma.issue.findMany({
    where: {
      status,
    },
  });
  return (
    <div>
      <IssuesActions />
      <Table.Root variant="surface">
        <Table.Header>
          <Table.Row>
            {columns.map((c) => (
              <Table.ColumnHeaderCell key={c.value} className={c.className}>
                <Link
                  href={{
                    // pathname: "/issues",
                    query: {
                      status,
                      orderBy: c.value,
                    },
                  }}
                >
                  {c.label}
                </Link>
                {orderBy === c.value && <ArrowUpIcon className="inline ml-1" />}
              </Table.ColumnHeaderCell>
            ))}
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {issues.map((issue) => (
            <Table.Row key={issue.id}>
              <Table.Cell>
                <Link href={`/issues/${issue.id}`}> {issue.title}</Link>
                <div className="block md:hidden">
                  <IssueStatusBadge status={issue.status} />
                </div>
              </Table.Cell>
              <Table.Cell className="hidden md:table-cell">
                <IssueStatusBadge status={issue.status} />
              </Table.Cell>
              <Table.Cell className="hidden md:table-cell">
                {issue.createdAt.toDateString()}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </div>
  );
};

// export const dynamic = 'force-dynamic';
// export const revalidate = 0;

export default IssuesPage;

// to load a specific section of loading / suspense

// import prisma from "@/prisma/client";
// import { Table, Skeleton } from "@radix-ui/themes";
// import { Link, IssueStatusBadge } from "../components/";
// import IssuesActions from "./IssuesActions";
// import delay from "delay";
// import { Suspense } from "react";

// // 1. Create a wrapper component for the Badge that fetches or delays
// interface StatusProps {
//   status: any; // Use your specific Status type from Prisma
// }

// const AsyncStatusBadge = async ({ status }: StatusProps) => {
//   // Simulate a specific delay for the status check
//   await delay(2000);
//   return <IssueStatusBadge status={status} />;
// };

// const IssuesPage = async () => {
//   // Fetch the issues list immediately
//   const issues = await prisma.issue.findMany();

//   return (
//     <div>
//       <IssuesActions />
//       <Table.Root variant="surface">
//         <Table.Header>
//           <Table.Row>
//             <Table.ColumnHeaderCell>Issue</Table.ColumnHeaderCell>
//             <Table.ColumnHeaderCell className="hidden md:table-cell">
//               Status
//             </Table.ColumnHeaderCell>
//             <Table.ColumnHeaderCell className="hidden md:table-cell">
//               Created
//             </Table.ColumnHeaderCell>
//           </Table.Row>
//         </Table.Header>
//         <Table.Body>
//           {issues.map((issue) => (
//             <Table.Row key={issue.id}>
//               <Table.Cell>
//                 <Link href={`/issues/${issue.id}`}> {issue.title}</Link>
//                 {/* Mobile Status - also using Suspense */}
//                 <div className="block md:hidden">
//                   <Suspense fallback={<Skeleton width="50px" height="20px" />}>
//                     <AsyncStatusBadge status={issue.status} />
//                   </Suspense>
//                 </div>
//               </Table.Cell>

//               {/* Desktop Status - THE SPECIFIC LOADING SECTION */}
//               <Table.Cell className="hidden md:table-cell">
//                 <Suspense fallback={<Skeleton width="60px" height="24px" />}>
//                    <AsyncStatusBadge status={issue.status} />
//                 </Suspense>
//               </Table.Cell>

//               <Table.Cell className="hidden md:table-cell">
//                 {issue.createdAt.toDateString()}
//               </Table.Cell>
//             </Table.Row>
//           ))}
//         </Table.Body>
//       </Table.Root>
//     </div>
//   );
// };

// export default IssuesPage;
