// app/issues/_components/IssueFormWrapper.tsx
'use client'

import dynamic from "next/dynamic";
import IssueFormSkeleton from "../[id]/edit/loading";

const IssueForm = dynamic(() => import("./IssueForm"), {
  ssr: false,
  loading: () => <IssueFormSkeleton />,
});

// This component acts as the bridge
export default function IssueFormWrapper({ issue }: { issue: any }) {
  return <IssueForm issue={issue} />;
}
