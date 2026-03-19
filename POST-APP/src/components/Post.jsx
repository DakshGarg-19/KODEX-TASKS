import { useState } from "react";

export const Post = ({ post, setPosts }) => {
  const { id, description, image, imageUrl } = post;

  const [edit, setEdit] = useState(false);
  const [desc, setDesc] = useState(description);

  const deletePost = () => {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  };

  const editPost = () => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, description: desc } : post,
      ),
    );
  };

  const handleBlur = () => {
    if (edit) {
      editPost();
      setEdit(false);
    }
  };

  return (
    <div className="relative flex h-fit w-4/5 max-w-xl flex-col items-center justify-center gap-4 rounded-lg border-3 border-cyan-600 p-4 pb-8">
      {imageUrl && (
        <img
          src={imageUrl}
          alt={image}
          className="max-h-96 w-full rounded-lg"
        />
      )}

      <input
        readOnly={!edit}
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        onBlur={handleBlur}
        className={`mt-2 h-fit max-h-24 w-full overflow-y-auto text-center font-mono text-white caret-amber-50 ${edit ? "rounded-lg border-2 border-white py-2" : "outline-none"}`}
      ></input>

      <div className="absolute right-2 bottom-2 flex items-center">
        <svg
          onClick={() => setEdit(!edit)}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="mr-2 size-6 cursor-pointer text-cyan-500"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
          />
        </svg>

        <svg
          onClick={deletePost}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-5 cursor-pointer text-red-500"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
          />
        </svg>
      </div>
    </div>
  );
};
