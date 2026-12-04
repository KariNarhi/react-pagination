import { useState, useEffect, useRef } from "react";
import Posts from "./components/Posts";
import Pagination from "./components/Pagination";
import axios from "axios";
import { useMediaQuery } from "./hooks/useMediaQuery";
import type { Post } from "./types";
import "./App.css";

const App = () => {
  // Initialize states
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(10);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    // Get posts from jsonplaceholder Fake Online REST API
    const fetchPosts = async () => {
      setLoading(true);
      const res = await axios.get<Post[]>("https://jsonplaceholder.typicode.com/posts");
      setPosts(res.data);
      setLoading(false);
    };

    void fetchPosts();
  }, []);

  const indexOfLastPost = currentPage * postsPerPage; // Get last post index
  const indexOfFirstPost = indexOfLastPost - postsPerPage; // Get first post index
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost); // Get current posts

  const totalPages = Math.max(1, Math.ceil(posts.length / postsPerPage));

  // Change page (clamped), and bring the top of the list back into view on small screens
  const paginate = (pageNumber: number): void => {
    setCurrentPage(Math.min(Math.max(1, pageNumber), totalPages));
    titleRef.current?.scrollIntoView?.({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start"
    });
  };

  return (
    <div className="posts-container">
      <h1 ref={titleRef} className="app-title mb-4">Vice City Posts</h1>
      <Posts posts={currentPosts} loading={loading} />
      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        paginate={paginate}
      />
    </div>
  );
};

export default App;
