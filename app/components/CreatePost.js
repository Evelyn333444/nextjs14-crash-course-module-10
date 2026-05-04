//use client;
//This component is a client component because it uses useState and will have interactivity.
//This is how you make a client component in Next.js 14, you add "use client" at the top of the file. 
// This is a new feature in Next.js 14, it allows you to use client-side features like useState and useEffect in your components.

import { db } from '../../firebase';
import { collection, addDoc } from 'firebase/firestore';

function CreatePost() {

    async function addPost(formData) {
        "use server"

    const post = formData.get('text');
    await addDoc(collection(db, 'posts'), {
        post: post
    });
    revalidatePath("/posts");
    //This is how you get the data from the form, you use formData.get('name of the input field')    
    }
       
    return (
        <div>
            <h1 className="text-4xl font-bold text-center">Create Post</h1>
            <form action={addPost}>
                <input type="text" placeholder="Title" />
                <textarea placeholder="Content" className="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                <button className="p-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500" type="submit">Post</button>
            </form>
        </div>
    );
}

export default CreatePost;

//This is how you can make a post on firebase within next.js
                
