"use client";
import { useParams } from "next/navigation";
import CourseLiveUpdates from "@/components/CourseLiveUpdates";

export default function LivePage() {
  const { id } = useParams();

  return (
    <>
      <h1>Live мэдэгдэл</h1>
      <CourseLiveUpdates courseId={id} />
    </>
  );
}