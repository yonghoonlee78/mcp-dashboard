// src/App.tsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Post } from './types/Post';
import { initialPosts } from './data'; 
import PostList from './components/PostList'; 
import PostDetail from './components/PostDetail'; 
import AboutPage from './components/AboutPage'; 
import NotFoundPage from './components/NotFoundPage'; 
import Layout from './components/Layout'; 


const App: React.FC = () => {
  
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    setPosts(initialPosts);
  }, []); 

  return (
    <Router>
      <Layout> 
        <Routes>
         
          <Route path="/" element={<PostList posts={posts} />} />

          
          <Route path="/post/:id" element={<PostDetail posts={posts} />} />

         
          <Route path="/about" element={<AboutPage />} />

          
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
