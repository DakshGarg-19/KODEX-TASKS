import { useRef, useState } from "react";

export const Form = ({ setPosts }) => {
  const [desc, setDesc] = useState("");
  const fileRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const file = fileRef.current.files[0];
    const submitData = (url = null) => {
      const newPost = {
        id: crypto.randomUUID(),
        description: desc,
        image: file ? file.name : null,
        imageUrl: url,
      };
      setPosts((prev) => [newPost, ...prev]);
      setDesc("");
      fileRef.current.value = "";
    };

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => submitData(reader.result); // Fires after reading
      reader.readAsDataURL(file); // Starts the reading process
    } else {
      submitData(); // Just submit the text if no file
    }
  };

  return (
    <>
      <form
        action="/"
        onSubmit={handleSubmit}
        className="my-4 flex h-fit w-4/5 flex-col items-center justify-center gap-4 rounded-lg border-3 border-cyan-600 p-4"
      >
        <label htmlFor="post" className="font-mono text-2xl text-white">
          Description
        </label>
        <input
          type="text"
          id="post"
          name="desc"
          required={true}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="h-12 w-full rounded-lg border-2 border-white px-2 font-mono text-white caret-cyan-600"
        ></input>
        <input
          type="file"
          ref={fileRef}
          name="file"
          required={true}
          accept="image/png, image/jpeg, image/gif"
          className="h-12 w-full rounded-lg border-2 border-white bg-linear-to-t from-sky-500 to-indigo-500 px-2 font-mono font-bold text-[#222] caret-amber-50"
        ></input>
        <button type="submit" className="text-white">
          Post
        </button>
      </form>
    </>
  );
};
