import { useState } from "react";

const images = [
  { id: 1, url: "https://via.placeholder.com/150", title: "Sunset" },
  { id: 2, url: "https://via.placeholder.com/150", title: "Mountains" },
  { id: 3, url: "https://via.placeholder.com/150", title: "Ocean" },
  { id: 4, url: "https://via.placeholder.com/150", title: "Forest" },
  { id: 5, url: "https://via.placeholder.com/150", title: "Cityscape" },
];
 function Gallery() {
  const [search, setSearch] = useState("");

  const filteredImages = images.filter((image) =>
    image.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-4xl mx-auto\
    ">
      <input
        type="text"
        placeholder="Search images..."
        className="w-full p-2 mb-4 border rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {filteredImages.length > 0 ? (
          filteredImages.map((image) => (
            <div key={image.id} className="border rounded-lg overflow-hidden">
              <img src={image.url} alt={image.title} className="w-full h-auto" />
              <p className="text-center p-2">{image.title}</p>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center">No images found</p>
        )}
      </div>
    </div>
  );
}
export default Gallery;