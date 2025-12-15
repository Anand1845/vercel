import { SearchResult } from "./search-result";

interface PageProps {
  params: {
    slug: string;
  };
}

const Page = async ({ params }: PageProps) => {
  return (
    <div className="w-full">
      <SearchResult slug={params.slug} />
    </div>
  );
};

export default Page;
