import './style.css'

interface FlimImage {
  title: string;
  thumbnail_url: string;
  has_video_urls?: boolean;
  video_urls?: {
    url_thumbnail?: string;
  };
  [key: string]: any;
}

interface FlimResponse {
  query_response: {
    images: FlimImage[];
  };
}

async function fetchImages(): Promise<FlimImage[]> {
  console.log('Starting fetch request...');

  const proxyUrl = `${window.location.protocol}//${window.location.hostname}:3001/api/search`;
  console.log('Proxy URL:', proxyUrl);

  const response = await fetch(proxyUrl, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      "search": {
        "saved_images": false,
        "full_text": "horror",
        "similar_picture_id": "",
        "movie_id": "",
        "dop": "",
        "director": "",
        "brand": "",
        "agency": "",
        "production_company": "",
        "actor": "",
        "creator": "",
        "artist": "",
        "collection_id": "",
        "board_id": "",
        "filters": {
          "genres": [],
          "colors": [],
          "number_of_persons": [],
          "years": [],
          "shot_types": [],
          "movie_types": [],
          "aspect_ratio": [],
          "safety_content": [],
          "has_video_cuts": false,
          "camera_motions": []
        },
        "negative_filters": {
          "aspect_ratio": [],
          "genres": ["ANIMATION"],
          "movie_types": [],
          "colors": [],
          "shot_types": [],
          "number_of_persons": [],
          "years": [],
          "safety_content": ["nudity", "violence"]
        }
      },
      "page": 0,
      "sort_by": "",
      "order_by": "",
      "number_per_pages": 100
    })
  });

  console.log('Response status:', response.status);
  console.log('Response ok:', response.ok);

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Error response:', errorText);
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: FlimResponse = await response.json();
  console.log('Full response data:', data);
  console.log('Images array:', data.query_response?.images);
  console.log('Number of images:', data.query_response?.images?.length);

  return data.query_response.images;
}

function displayImages(images: FlimImage[]) {
  const imageList = document.querySelector<HTMLUListElement>('#imageList')!;
  imageList.innerHTML = '';

  images.forEach(image => {
    const li = document.createElement('li');

    if (image.has_video_urls && image.video_urls?.url_thumbnail) {
      const video = document.createElement('video');
      video.src = image.video_urls.url_thumbnail;
      video.poster = image.thumbnail_url;
      video.controls = true;
      video.loop = true;
      video.muted = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = 'auto';

      li.appendChild(video);
    } else {
      const img = document.createElement('img');
      img.src = image.thumbnail_url;
      img.alt = image.title;
      img.loading = 'lazy';

      li.appendChild(img);
    }

    const title = document.createElement('span');
    title.textContent = image.title;

    li.appendChild(title);
    imageList.appendChild(li);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const loadBtn = document.querySelector<HTMLButtonElement>('#loadBtn')!;
  const loading = document.querySelector<HTMLDivElement>('#loading')!;

  loadBtn.addEventListener('click', async () => {
    try {
      loading.style.display = 'block';
      loadBtn.disabled = true;

      console.log('Button clicked, fetching images...');
      const images = await fetchImages();
      console.log('Images fetched successfully:', images);
      displayImages(images);

      loading.style.display = 'none';
      loadBtn.disabled = false;
    } catch (error) {
      console.error('Error fetching images:', error);
      loading.textContent = `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
      loadBtn.disabled = false;
    }
  });
});
