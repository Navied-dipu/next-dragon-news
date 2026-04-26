import LeftBar from "@/app/component/HomePage/News/LeftBar";
import NewsCard from "@/app/component/HomePage/News/NewsCard";
import RightBar from "@/app/component/HomePage/News/RightBar";
import { getData, getNews } from "@/lib/data";


export default async function NewsCategoryPage({ params }) {
  const { Id } = await params;
  const categories = await getData();
  const news = await getNews(Id);

  return (
    <div className="container mx-auto grid grid-cols-12 gap-4 mt-5">
      <div className=" col-span-3">
        <h2 className="font-bold text-lg">All Categories</h2>
        <LeftBar categories={categories} activeId={Id}></LeftBar>
      </div>
      <div className=" col-span-6">
        {
          news.length > 0 ? (
            news.map((newsItem) => (
              <NewsCard key={newsItem._id} news={newsItem}></NewsCard>
            ))
          ) : (
            <p>No news found for this category.</p>
          )
        }
      </div>
      <div className="bg-blue-400 col-span-3">
        {" "}
        Social icons
        <RightBar></RightBar>
      </div>
    </div>
  )
}
