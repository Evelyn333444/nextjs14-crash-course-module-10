"use client";
//This component is a client component because it uses useState and will have interactivity.
//This is how you make a client component in Next.js 14, you add "use client" at the top of the file. 
// This is a new feature in Next.js 14, it allows you to use client-side features like useState and useEffect in your components.

import { useState } from 'react';

function CreatePost() {

    const [post, setPost] = useState({
        title: '',
        content: ''
    });
    return (
        <div>
            <h1 className="text-4xl font-bold text-center">Create Post</h1>
            <form>
                <input type="text" placeholder="Title" />
                <textarea placeholder="Content" className="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                <button className="p-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500" type="submit">Post</button>
            </form>
        </div>
    );
}

export default CreatePost;