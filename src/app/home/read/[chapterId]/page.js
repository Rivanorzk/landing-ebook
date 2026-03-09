async function getChapter(id) {

  const res = await fetch(`http://localhost:3000/api/chapter/${id}`);

  return res.json();
}

export default async function ReadPage({ params }) {

  const chapter = await getChapter(params.chapterId);

  return (
    <div className="max-w-3xl mx-auto p-10">

      <h1 className="text-3xl font-bold mb-6">
        {chapter.title}
      </h1>

      <div className="text-lg leading-relaxed whitespace-pre-line">

        {chapter.content}

      </div>

    </div>
  );
}