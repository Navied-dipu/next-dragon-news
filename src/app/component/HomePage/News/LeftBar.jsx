import Link from "next/link";


export default function LeftBar({ categories, activeId }) {
  return (
    <div> <ul className="flex flex-col gap-3 mt-2 ">
      {categories.news_category.map((category) => (
        <li
          key={category.category_id}
          className={`${
            activeId === category.category_id && "bg-blue-500 text-white"
          }`}

        >
          <Link className="block p-2 text-center rounded-md" href={`/category/${category.category_id}`}>{category.category_name}</Link>
        </li>
      ))}
    </ul></div>
  )
}
