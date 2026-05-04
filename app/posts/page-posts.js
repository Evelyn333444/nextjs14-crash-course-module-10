import React from 'react';
import CreatePost from '../components/CreatePost';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';

async function Page() {

const posts = await getDocs(collection(db, 'posts'));

  return (
    <div>
      <div>
      <CreatePost />
    </div>

    <ul>
      {posts.docs.map(post => (
        <li key={post.id}>{post.data().title}</li>
      ))}
    </ul>
    </div>
  );
}

export default Page
