import { notFound, redirect } from "next/navigation";
import WikiEditor from "@/components/wiki-editor";
import { getArticleById } from "@/lib/data/articles";
import { hexclaveServerApp } from "@/stack/server";

interface EditArticlePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditArticlePage({
  params,
}: EditArticlePageProps) {
  const user = await hexclaveServerApp.getUser();
  if (!user) {
    redirect("/handler/sign-in");
  }

  const { id } = await params;

  if (id === "new") {
    return <WikiEditor isEditing={true} articleId={id} />;
  }

  const article = await getArticleById(+id);
  if (!article) {
    notFound();
  }

  // In a real app, you would fetch the article data here
  // For now, we'll just show some mock data if it's not "new"
  //   const mockData =
  //     id !== "new"
  //       ? {
  //           title: `Sample Article ${id}`,
  //           content: `# Sample Article ${id}

  // This is some sample markdown content for article ${id}.

  // ## Features
  // - **Bold text**
  // - *Italic text*
  // - [Links](https://example.com)

  // ## Code Example
  // \`\`\`javascript
  // console.log("Hello from article ${id}");
  // \`\`\`

  // This would normally be fetched from your API.`,
  //         }
  //       : {};

  return (
    <WikiEditor
      initialTitle={article.title}
      initialContent={article.content}
      isEditing={true}
      articleId={id}
    />
  );
}
