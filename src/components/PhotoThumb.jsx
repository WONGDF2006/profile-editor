import { useEffect, useRef } from 'react';

// Shows a chosen File as an image. The effect creates an object URL for the file and its cleanup
// revokes it, so an old photo's memory is freed as soon as a new file is picked (or on unmount).
function PhotoThumb({ file, alt, className }) {
  const imgRef = useRef(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    imgRef.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  return <img ref={imgRef} className={className} alt={alt} width="96" height="96" />;
}

export default PhotoThumb;
