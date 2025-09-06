import ArticleInfoCard from "@/app/(state)/products/_folders/components/ProductsInfoCard";
import RelatedArticles from "@/app/(state)/products/_folders/components/RelatedProducts";

type Props = {
  params: Promise<{
    handle: string;
  }>;
};

const Page = async ({ params }: Props) => {
  const { handle } = await params;

  return (
    <div className="container mx-auto px-4 py-8">
      <ArticleInfoCard handle={handle} />

      <RelatedArticles handle={handle} />
    </div>
  );
};

export default Page;
