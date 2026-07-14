import json
import requests
import os
from urllib.parse import urlparse
import time

def download_images_from_json(json_file_path, output_dir="downloaded_images"):
    """
    Download all images from URLs in a JSON file containing page_photo entries.
    
    Args:
        json_file_path (str): Path to the JSON file
        output_dir (str): Directory to save downloaded images
    """
    
    # Create output directory if it doesn't exist
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
    
    # Read JSON data
    try:
        with open(json_file_path, 'r', encoding='utf-8') as file:
            data = json.load(file)
    except FileNotFoundError:
        print(f"Error: File '{json_file_path}' not found.")
        return
    except json.JSONDecodeError as e:
        print(f"Error parsing JSON: {e}")
        return
    
    # Extract all photo URLs
    photo_urls = []
    for item in data:
        if item.get('type') == 'page_photo' and 'uri' in item:
            photo_urls.append({
                'id': item.get('id', 'unknown'),
                'url': item['uri']
            })
    
    if not photo_urls:
        print("No photo URLs found in the JSON file.")
        return
    
    print(f"Found {len(photo_urls)} images to download.")
    
    # Download each image
    successful_downloads = 0
    failed_downloads = 0
    
    for idx, photo in enumerate(photo_urls, 1):
        url = photo['url']
        photo_id = photo['id']
        
        # Extract filename from URL or use ID
        parsed_url = urlparse(url)
        filename = os.path.basename(parsed_url.path)
        
        # If no filename in URL, use the ID
        if not filename or '.' not in filename:
            # Try to get extension from URL parameters or default to .jpg
            if 'oe=' in url:
                # Facebook URLs often have image extensions in the URL path
                if '_n.jpg' in url:
                    filename = f"{photo_id}.jpg"
                elif '_n.png' in url:
                    filename = f"{photo_id}.png"
                else:
                    filename = f"{photo_id}.jpg"
            else:
                filename = f"{photo_id}.jpg"
        
        # Ensure filename is unique
        filepath = os.path.join(output_dir, filename)
        counter = 1
        base, ext = os.path.splitext(filename)
        while os.path.exists(filepath):
            new_filename = f"{base}_{counter}{ext}"
            filepath = os.path.join(output_dir, new_filename)
            counter += 1
        
        # Download the image
        try:
            headers = {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
            
            response = requests.get(url, headers=headers, timeout=30, stream=True)
            response.raise_for_status()  # Raise an exception for bad status codes
            
            # Check if the response is an image
            content_type = response.headers.get('content-type', '')
            if 'image' not in content_type:
                print(f"Warning: URL {idx} might not be an image (content-type: {content_type})")
            
            # Save the image
            with open(filepath, 'wb') as f:
                for chunk in response.iter_content(chunk_size=8192):
                    f.write(chunk)
            
            # Get file size
            file_size = os.path.getsize(filepath)
            if file_size < 1000:  # Less than 1KB likely not a valid image
                print(f"Warning: Image {idx} is very small ({file_size} bytes) - might be invalid")
            
            successful_downloads += 1
            print(f"Downloaded {idx}/{len(photo_urls)}: {filename} (ID: {photo_id})")
            
        except requests.exceptions.Timeout:
            print(f"Timeout error downloading {idx}: {url}")
            failed_downloads += 1
        except requests.exceptions.RequestException as e:
            print(f"Error downloading {idx}: {e}")
            failed_downloads += 1
        except Exception as e:
            print(f"Unexpected error downloading {idx}: {e}")
            failed_downloads += 1
        
        # Add a small delay to avoid rate limiting
        if idx < len(photo_urls):
            time.sleep(0.5)
    
    # Print summary
    print(f"\nDownload complete!")
    print(f"Successfully downloaded: {successful_downloads}")
    print(f"Failed downloads: {failed_downloads}")
    print(f"Images saved to: {os.path.abspath(output_dir)}")

def verify_image_integrity(directory="downloaded_images"):
    """
    Optional: Verify downloaded images are valid.
    """
    from PIL import Image
    import os
    
    image_files = [f for f in os.listdir(directory) 
                  if f.lower().endswith(('.jpg', '.jpeg', '.png', '.gif', '.bmp'))]
    
    invalid_images = []
    for img_file in image_files:
        filepath = os.path.join(directory, img_file)
        try:
            with Image.open(filepath) as img:
                img.verify()  # Verify the image is valid
        except Exception as e:
            invalid_images.append((img_file, str(e)))
    
    if invalid_images:
        print(f"\nFound {len(invalid_images)} invalid images:")
        for img, error in invalid_images[:5]:  # Show first 5
            print(f"  - {img}: {error}")
    else:
        print("\nAll images appear valid!")

if __name__ == "__main__":
    # Specify your JSON file path
    json_file = "dataset_facebook-pages-scraper_2026-07-14_10-28-19-656.json"
    
    # Download all images
    download_images_from_json(json_file, "facebook_images")
    
    # Optional: Verify images (requires Pillow: pip install Pillow)
    # Uncomment the next line to verify images
    # verify_image_integrity("facebook_images")