import React from 'react';

function Page(params) {
  return (
    <div>
      Post details page: {params.name}
      //This is a dynamic route, the file name is [id].js, the id can be accessed through params.id
    </div>
  );
}

export default Page