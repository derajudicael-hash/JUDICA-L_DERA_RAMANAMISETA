import Link from "next/link";

type ArticleCardProps = {
  id: number;
  title: string;
  content: string;
  author: string;
  category: string;
  image: string;
};

const ArticleCard = ({
  id,
  title,
  content,
  author,
  category,
  image,
}: ArticleCardProps) => {
  return (
    <div className="card bg-base-100 w-96 shadow-xl hover:shadow-2xl transition duration-300">
      <figure className="px-10 pt-10">
        <img
          src={image}
          alt={title}
          className="rounded-xl h-48 object-cover"
        />
      </figure>

      <div className="card-body items-center text-center">
        <div className="badge badge-primary mb-2">{category}</div>

        <h2 className="card-title">{title}</h2>

        {/* Correction : slice + optional chaining */}
        <p className="text-sm opacity-80">
          {content?.slice(0, 80) || ""}...
        </p>

        <p className="text-xs mt-2"> {author}</p>

        <div className="card-actions mt-4">
          <Link href={`/article/${id}`}>
            <button className="btn btn-primary">Lire plus</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;