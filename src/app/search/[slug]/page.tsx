import { Jewelery } from "./jewelery";

const page = ({ params }: { params: { slug: string } }) => {
  return (
    <div className="w-full">
      <Jewelery slug={params.slug} />
    </div>
  );
};

export default page;
