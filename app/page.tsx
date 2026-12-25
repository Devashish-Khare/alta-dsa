import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";

async function TopicList() {
  const supabase = await createClient();
  const { data: topics, error } = await supabase
    .from("topics")
    .select("id, position, title")
    .eq("level", 1)
    .order("position");

  if (error) return <p>Could not load topics: {error.message}</p>;

  return (
    <ol className="mt-4 space-y-2">
      {topics.map((topic) => (
        <li key={topic.id} className="rounded border p-3">
          {topic.position}. {topic.title}
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-bold">ALTA DSA</h1>
      <h2 className="mt-6 text-xl font-semibold">DSA-1 roadmap</h2>
      <Suspense fallback={<p className="mt-4">Loading topics...</p>}>
        <TopicList />
      </Suspense>
    </main>
  );
}
