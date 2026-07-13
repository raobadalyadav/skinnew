import { Page } from "@/models/Page";
import mongoose from "mongoose";
import PageForm from "@/components/admin/PageForm";
import { notFound } from "next/navigation";

export default async function EditPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  if (mongoose.connection.readyState !== 1) {
    await mongoose.connect(process.env.MONGODB_URI as string);
  }

  const page = await Page.findOne({ slug }).lean();

  if (!page) {
    notFound();
  }

  const initialData = {
    title: page.title,
    slug: page.slug,
    content: page.content,
    isActive: page.isActive,
  };

  return <PageForm initialData={initialData} isEditing={true} />;
}
